// server/index.ts
import express2 from "express";
import session from "express-session";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
import { randomUUID } from "crypto";
var MemStorage = class {
  users;
  registries;
  gifts;
  donations;
  constructor() {
    this.users = /* @__PURE__ */ new Map();
    this.registries = /* @__PURE__ */ new Map();
    this.gifts = /* @__PURE__ */ new Map();
    this.donations = /* @__PURE__ */ new Map();
  }
  async getUser(id) {
    return this.users.get(id);
  }
  async getUserByEmail(email) {
    return Array.from(this.users.values()).find(
      (user) => user.email === email
    );
  }
  async createUser(insertUser) {
    const id = randomUUID();
    const user = {
      ...insertUser,
      id,
      profileImage: insertUser.profileImage || null,
      createdAt: /* @__PURE__ */ new Date()
    };
    this.users.set(id, user);
    return user;
  }
  async getRegistry(id) {
    return this.registries.get(id);
  }
  async getRegistryBySlug(slug) {
    return Array.from(this.registries.values()).find(
      (registry) => registry.slug === slug
    );
  }
  async createRegistry(registryData) {
    const id = randomUUID();
    const slug = this.generateSlug();
    const registry = {
      ...registryData,
      id,
      slug,
      description: registryData.description || null,
      isPublished: registryData.isPublished || false,
      createdAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.registries.set(id, registry);
    return registry;
  }
  async updateRegistry(id, updates) {
    const registry = this.registries.get(id);
    if (registry) {
      const updatedRegistry = {
        ...registry,
        ...updates,
        updatedAt: /* @__PURE__ */ new Date()
      };
      this.registries.set(id, updatedRegistry);
      return updatedRegistry;
    }
    return void 0;
  }
  async getGiftsByRegistryId(registryId) {
    return Array.from(this.gifts.values()).filter(
      (gift) => gift.registryId === registryId
    );
  }
  async createGift(insertGift) {
    if (insertGift.allowFunding && (!insertGift.upiId || !insertGift.upiQrCode)) {
      throw new Error("UPI ID and QR Code are required when enabling payments");
    }
    const id = randomUUID();
    const gift = {
      ...insertGift,
      id,
      url: insertGift.url || null,
      price: null,
      // No price in our simplified version
      notes: insertGift.notes || null,
      imageUrl: insertGift.imageUrl || null,
      isPurchased: false,
      purchasedBy: null,
      allowFunding: insertGift.allowFunding || false,
      fundingGoal: insertGift.fundingGoal || "0.00",
      fundingReceived: "0.00",
      upiQrCode: insertGift.upiQrCode || null,
      upiId: insertGift.upiId || null,
      createdAt: /* @__PURE__ */ new Date()
    };
    this.gifts.set(id, gift);
    return gift;
  }
  async updateGift(id, updates) {
    const gift = this.gifts.get(id);
    if (gift) {
      const updatedGift = {
        ...gift,
        ...updates
      };
      this.gifts.set(id, updatedGift);
      return updatedGift;
    }
    return void 0;
  }
  async deleteGift(id) {
    return this.gifts.delete(id);
  }
  async getDonationsByGiftId(giftId) {
    return Array.from(this.donations.values()).filter(
      (donation) => donation.giftId === giftId
    );
  }
  async createDonation(insertDonation) {
    const id = randomUUID();
    const donation = {
      ...insertDonation,
      id,
      donorEmail: insertDonation.donorEmail || null,
      message: insertDonation.message || null,
      createdAt: /* @__PURE__ */ new Date()
    };
    this.donations.set(id, donation);
    return donation;
  }
  async updateGiftFunding(giftId, newTotal) {
    const gift = this.gifts.get(giftId);
    if (gift) {
      const updatedGift = {
        ...gift,
        fundingReceived: newTotal.toFixed(2)
      };
      this.gifts.set(giftId, updatedGift);
      return updatedGift;
    }
    return void 0;
  }
  generateSlug() {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < 8; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    if (Array.from(this.registries.values()).some((r) => r.slug === result)) {
      return this.generateSlug();
    }
    return result;
  }
};
var storage = new MemStorage();

// shared/schema.ts
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
var sessions = pgTable("sessions", {
  sid: varchar("sid").primaryKey(),
  sess: text("sess").notNull(),
  expire: timestamp("expire").notNull()
});
var users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  profileImage: text("profile_image"),
  createdAt: timestamp("created_at").defaultNow()
});
var registries = pgTable("registries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  slug: varchar("slug").notNull().unique(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  title: text("title").notNull(),
  description: text("description"),
  isPublished: boolean("is_published").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var gifts = pgTable("gifts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  registryId: varchar("registry_id").references(() => registries.id).notNull(),
  title: text("title").notNull(),
  url: text("url"),
  price: decimal("price", { precision: 10, scale: 2 }),
  notes: text("notes"),
  imageUrl: text("image_url"),
  isPurchased: boolean("is_purchased").default(false),
  purchasedBy: text("purchased_by"),
  allowFunding: boolean("allow_funding").default(false),
  fundingGoal: decimal("funding_goal", { precision: 10, scale: 2 }).default("0.00"),
  fundingReceived: decimal("funding_received", { precision: 10, scale: 2 }).default("0.00"),
  upiQrCode: text("upi_qr_code"),
  // UPI QR code image URL
  upiId: text("upi_id"),
  // UPI ID like user@paytm
  createdAt: timestamp("created_at").defaultNow()
});
var donations = pgTable("donations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  giftId: varchar("gift_id").references(() => gifts.id).notNull(),
  donorName: text("donor_name").notNull(),
  donorEmail: text("donor_email"),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow()
});
var insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true
});
var insertRegistrySchema = createInsertSchema(registries).omit({
  id: true,
  slug: true,
  userId: true,
  createdAt: true,
  updatedAt: true
});
var insertGiftSchema = createInsertSchema(gifts).omit({
  id: true,
  price: true,
  isPurchased: true,
  purchasedBy: true,
  fundingReceived: true,
  createdAt: true
});
var insertDonationSchema = createInsertSchema(donations).omit({
  id: true,
  createdAt: true
});
var updateRegistrySchema = createInsertSchema(registries).omit({
  id: true,
  slug: true,
  userId: true,
  createdAt: true,
  updatedAt: true
}).partial();

// server/routes.ts
async function registerRoutes(app2) {
  app2.post("/api/auth/signup", async (req, res) => {
    try {
      const { email, password, name } = req.body;
      if (!email || !password || !name) {
        return res.status(400).json({ message: "Missing required fields" });
      }
      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }
      const user = await storage.createUser({ email, name });
      req.session.userId = user.id;
      res.json({ id: user.id, email: user.email, name: user.name });
    } catch (error) {
      console.error("Signup error:", error);
      res.status(400).json({ message: "Account creation failed" });
    }
  });
  app2.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ message: "Missing credentials" });
      }
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      req.session.userId = user.id;
      res.json({ id: user.id, email: user.email, name: user.name });
    } catch (error) {
      console.error("Login error:", error);
      res.status(401).json({ message: "Login failed" });
    }
  });
  app2.get("/api/auth/user", async (req, res) => {
    try {
      const session2 = req.session;
      if (!session2?.userId) {
        return res.status(401).json({ message: "Not authenticated" });
      }
      const user = await storage.getUser(session2.userId);
      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }
      res.json({ id: user.id, email: user.email, name: user.name });
    } catch (error) {
      res.status(401).json({ message: "Authentication failed" });
    }
  });
  app2.post("/api/auth/logout", async (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "Could not log out" });
      }
      res.json({ success: true });
    });
  });
  app2.post("/api/registries", async (req, res) => {
    try {
      const session2 = req.session;
      if (!session2?.userId) {
        return res.status(401).json({ message: "Authentication required" });
      }
      const validatedData = insertRegistrySchema.parse(req.body);
      const registry = await storage.createRegistry({ ...validatedData, userId: session2.userId });
      res.json(registry);
    } catch (error) {
      res.status(400).json({ message: "Invalid registry data" });
    }
  });
  app2.get("/api/registries/:slug", async (req, res) => {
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
  app2.patch("/api/registries/:id", async (req, res) => {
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
  app2.get("/api/registries/:id/gifts", async (req, res) => {
    try {
      const { id } = req.params;
      const gifts2 = await storage.getGiftsByRegistryId(id);
      res.json(gifts2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch gifts" });
    }
  });
  app2.post("/api/registries/:id/gifts", async (req, res) => {
    try {
      const { id } = req.params;
      const giftData = { ...req.body, registryId: id };
      const validatedData = insertGiftSchema.parse(giftData);
      const gift = await storage.createGift(validatedData);
      res.json(gift);
    } catch (error) {
      res.status(400).json({ message: "Invalid gift data" });
    }
  });
  app2.patch("/api/gifts/:id", async (req, res) => {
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
  app2.delete("/api/gifts/:id", async (req, res) => {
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
  app2.get("/api/gifts/:giftId/donations", async (req, res) => {
    try {
      const { giftId } = req.params;
      const donations2 = await storage.getDonationsByGiftId(giftId);
      res.json(donations2);
    } catch (error) {
      res.status(500).json({ message: "Failed to get donations" });
    }
  });
  app2.post("/api/gifts/:giftId/donations", async (req, res) => {
    try {
      const { giftId } = req.params;
      const donationData = insertDonationSchema.parse({
        ...req.body,
        giftId
      });
      const donation = await storage.createDonation(donationData);
      const donations2 = await storage.getDonationsByGiftId(giftId);
      const totalFunding = donations2.reduce((sum, d) => sum + parseFloat(d.amount), 0);
      await storage.updateGiftFunding(giftId, totalFunding);
      res.status(201).json(donation);
    } catch (error) {
      console.error("Create donation error:", error);
      res.status(400).json({ message: "Failed to create donation" });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json({ limit: "10mb" }));
app.use(express2.urlencoded({ extended: false, limit: "10mb" }));
app.use(session({
  secret: "wedding-registry-secret",
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1e3 }
  // 24 hours
}));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`serving on port ${port}`);
  });
})();
