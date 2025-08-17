import { 
  type User, 
  type InsertUser, 
  type Registry, 
  type InsertRegistry,
  type UpdateRegistry,
  type Gift,
  type InsertGift,
  type Donation,
  type InsertDonation
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Registry methods
  getRegistry(id: string): Promise<Registry | undefined>;
  getRegistryBySlug(slug: string): Promise<Registry | undefined>;
  createRegistry(registry: InsertRegistry & { userId: string }): Promise<Registry>;
  updateRegistry(id: string, updates: UpdateRegistry): Promise<Registry | undefined>;
  
  // Gift methods
  getGiftsByRegistryId(registryId: string): Promise<Gift[]>;
  createGift(gift: InsertGift): Promise<Gift>;
  updateGift(id: string, updates: Partial<Gift>): Promise<Gift | undefined>;
  deleteGift(id: string): Promise<boolean>;
  
  // Donation methods
  getDonationsByGiftId(giftId: string): Promise<Donation[]>;
  createDonation(donation: InsertDonation): Promise<Donation>;
  updateGiftFunding(giftId: string, newTotal: number): Promise<Gift | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private registries: Map<string, Registry>;
  private gifts: Map<string, Gift>;
  private donations: Map<string, Donation>;

  constructor() {
    this.users = new Map();
    this.registries = new Map();
    this.gifts = new Map();
    this.donations = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      profileImage: insertUser.profileImage || null,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async getRegistry(id: string): Promise<Registry | undefined> {
    return this.registries.get(id);
  }

  async getRegistryBySlug(slug: string): Promise<Registry | undefined> {
    return Array.from(this.registries.values()).find(
      (registry) => registry.slug === slug,
    );
  }

  async createRegistry(registryData: InsertRegistry & { userId: string }): Promise<Registry> {
    const id = randomUUID();
    const slug = this.generateSlug();
    const registry: Registry = { 
      ...registryData, 
      id,
      slug,
      description: registryData.description || null,
      isPublished: registryData.isPublished || false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.registries.set(id, registry);
    return registry;
  }

  async updateRegistry(id: string, updates: UpdateRegistry): Promise<Registry | undefined> {
    const registry = this.registries.get(id);
    if (registry) {
      const updatedRegistry: Registry = {
        ...registry,
        ...updates,
        updatedAt: new Date(),
      };
      this.registries.set(id, updatedRegistry);
      return updatedRegistry;
    }
    return undefined;
  }

  async getGiftsByRegistryId(registryId: string): Promise<Gift[]> {
    return Array.from(this.gifts.values()).filter(
      (gift) => gift.registryId === registryId,
    );
  }

  async createGift(insertGift: InsertGift): Promise<Gift> {
    // Validate required UPI fields when funding is enabled
    if (insertGift.allowFunding && (!insertGift.upiId || !insertGift.upiQrCode)) {
      throw new Error("UPI ID and QR Code are required when enabling payments");
    }
    
    const id = randomUUID();
    const gift: Gift = { 
      ...insertGift, 
      id,
      url: insertGift.url || null,
      price: null, // No price in our simplified version
      notes: insertGift.notes || null,
      imageUrl: insertGift.imageUrl || null,
      isPurchased: false,
      purchasedBy: null,
      allowFunding: insertGift.allowFunding || false,
      fundingGoal: insertGift.fundingGoal || "0.00",
      fundingReceived: "0.00",
      upiQrCode: insertGift.upiQrCode || null,
      upiId: insertGift.upiId || null,
      category: insertGift.category || null,
      createdAt: new Date(),
    };
    this.gifts.set(id, gift);
    return gift;
  }

  async updateGift(id: string, updates: Partial<Gift>): Promise<Gift | undefined> {
    const gift = this.gifts.get(id);
    if (gift) {
      const updatedGift: Gift = {
        ...gift,
        ...updates,
      };
      this.gifts.set(id, updatedGift);
      return updatedGift;
    }
    return undefined;
  }

  async deleteGift(id: string): Promise<boolean> {
    return this.gifts.delete(id);
  }

  async getDonationsByGiftId(giftId: string): Promise<Donation[]> {
    return Array.from(this.donations.values()).filter(
      (donation) => donation.giftId === giftId,
    );
  }

  async createDonation(insertDonation: InsertDonation): Promise<Donation> {
    const id = randomUUID();
    const donation: Donation = {
      ...insertDonation,
      id,
      donorEmail: insertDonation.donorEmail || null,
      message: insertDonation.message || null,
      createdAt: new Date(),
    };
    this.donations.set(id, donation);
    return donation;
  }

  async updateGiftFunding(giftId: string, newTotal: number): Promise<Gift | undefined> {
    const gift = this.gifts.get(giftId);
    if (gift) {
      const updatedGift: Gift = {
        ...gift,
        fundingReceived: newTotal.toFixed(2),
      };
      this.gifts.set(giftId, updatedGift);
      return updatedGift;
    }
    return undefined;
  }

  private generateSlug(): string {
    // Generate a unique 8-character slug
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 8; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    // Check if slug already exists, if so generate a new one
    if (Array.from(this.registries.values()).some(r => r.slug === result)) {
      return this.generateSlug();
    }
    
    return result;
  }
}

export const storage = new MemStorage();
