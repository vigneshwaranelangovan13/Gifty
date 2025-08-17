import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertRegistrySchema, insertGiftSchema, updateRegistrySchema, insertDonationSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Simple auth for demo - stores user in memory session
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const { email, password, name } = req.body;
      if (!email || !password || !name) {
        return res.status(400).json({ message: "Missing required fields" });
      }
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }
      
      // Create new user
      const user = await storage.createUser({ email, name });
      
      // Store user session
      (req as any).session.userId = user.id;
      
      res.json({ id: user.id, email: user.email, name: user.name });
    } catch (error) {
      console.error("Signup error:", error);
      res.status(400).json({ message: "Account creation failed" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ message: "Missing credentials" });
      }
      
      // Find user by email
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      
      // Store user session
      (req as any).session.userId = user.id;
      
      res.json({ id: user.id, email: user.email, name: user.name });
    } catch (error) {
      console.error("Login error:", error);
      res.status(401).json({ message: "Login failed" });
    }
  });

  app.get("/api/auth/user", async (req, res) => {
    try {
      const session = (req as any).session;
      if (!session?.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }
      
      const user = await storage.getUser(session.userId);
      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }
      
      res.json({ id: user.id, email: user.email, name: user.name });
    } catch (error) {
      res.status(401).json({ message: "Authentication failed" });
    }
  });

  app.post("/api/auth/logout", async (req, res) => {
    (req as any).session.destroy((err: any) => {
      if (err) {
        return res.status(500).json({ message: "Could not log out" });
      }
      res.json({ success: true });
    });
  });

  // Create new registry (requires auth)
  app.post("/api/registries", async (req, res) => {
    try {
      const session = (req as any).session;
      if (!session?.userId) {
        return res.status(401).json({ message: "Authentication required" });
      }
      
      const validatedData = insertRegistrySchema.parse(req.body);
      const registry = await storage.createRegistry({ ...validatedData, userId: session.userId });
      res.json(registry);
    } catch (error) {
      res.status(400).json({ message: "Invalid registry data" });
    }
  });

  // Get registry by slug
  app.get("/api/registries/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const registry = await storage.getRegistryBySlug(slug);
      
      if (!registry) {
        return res.status(404).json({ message: "Registry not found" });
      }
      
      res.json(registry);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch registry" });
    }
  });

  // Update registry
  app.patch("/api/registries/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const validatedData = updateRegistrySchema.parse(req.body);
      const registry = await storage.updateRegistry(id, validatedData);
      
      if (!registry) {
        return res.status(404).json({ message: "Registry not found" });
      }
      
      res.json(registry);
    } catch (error) {
      res.status(400).json({ message: "Invalid registry data" });
    }
  });

  // Get gifts for a registry
  app.get("/api/registries/:id/gifts", async (req, res) => {
    try {
      const { id } = req.params;
      const gifts = await storage.getGiftsByRegistryId(id);
      res.json(gifts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch gifts" });
    }
  });

  // Add gift to registry
  app.post("/api/registries/:id/gifts", async (req, res) => {
    try {
      const { id } = req.params;
      const giftData = { ...req.body, registryId: id };
      
      // Convert fundingGoal string to decimal if provided and allowFunding is true
      if (giftData.allowFunding && giftData.fundingGoal) {
        giftData.fundingGoal = parseFloat(giftData.fundingGoal).toString();
      } else if (!giftData.allowFunding) {
        // Ensure funding fields are null when funding is not allowed
        giftData.fundingGoal = "0.00";
        giftData.upiQrCode = null;
        giftData.upiId = null;
      }
      
      console.log("Creating gift with data:", JSON.stringify(giftData, null, 2));
      const validatedData = insertGiftSchema.parse(giftData);
      console.log("Validated gift data:", JSON.stringify(validatedData, null, 2));
      const gift = await storage.createGift(validatedData);
      console.log("Created gift:", JSON.stringify(gift, null, 2));
      res.json(gift);
    } catch (error: any) {
      console.error("Gift creation error:", error);
      res.status(400).json({ message: "Invalid gift data", error: error?.message });
    }
  });

  // Update gift
  app.patch("/api/gifts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const gift = await storage.updateGift(id, req.body);
      
      if (!gift) {
        return res.status(404).json({ message: "Gift not found" });
      }
      
      res.json(gift);
    } catch (error) {
      res.status(500).json({ message: "Failed to update gift" });
    }
  });

  // Delete gift
  app.delete("/api/gifts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteGift(id);
      
      if (!success) {
        return res.status(404).json({ message: "Gift not found" });
      }
      
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete gift" });
    }
  });

  // Get donations for a gift
  app.get("/api/gifts/:giftId/donations", async (req, res) => {
    try {
      const { giftId } = req.params;
      const donations = await storage.getDonationsByGiftId(giftId);
      res.json(donations);
    } catch (error) {
      res.status(500).json({ message: "Failed to get donations" });
    }
  });

  // Create a donation for a gift
  app.post("/api/gifts/:giftId/donations", async (req, res) => {
    try {
      const { giftId } = req.params;
      const donationData = insertDonationSchema.parse({
        ...req.body,
        giftId,
      });

      const donation = await storage.createDonation(donationData);
      
      // Update the gift's funding received
      const donations = await storage.getDonationsByGiftId(giftId);
      const totalFunding = donations.reduce((sum, d) => sum + parseFloat(d.amount), 0);
      await storage.updateGiftFunding(giftId, totalFunding);
      
      res.status(201).json(donation);
    } catch (error) {
      console.error("Create donation error:", error);
      res.status(400).json({ message: "Failed to create donation" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
