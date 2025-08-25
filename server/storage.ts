import { type User, type InsertUser, type Equipment, type InsertEquipment, type Inquiry, type InsertInquiry } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllEquipment(): Promise<Equipment[]>;
  getEquipmentByType(type: string): Promise<Equipment[]>;
  getEquipmentById(id: string): Promise<Equipment | undefined>;
  createEquipment(equipment: InsertEquipment): Promise<Equipment>;
  
  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;
  getAllInquiries(): Promise<Inquiry[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private equipment: Map<string, Equipment>;
  private inquiries: Map<string, Inquiry>;

  constructor() {
    this.users = new Map();
    this.equipment = new Map();
    this.inquiries = new Map();
    
    // Initialize with sample equipment data
    this.initializeEquipment();
  }

  private initializeEquipment() {
    const equipmentData: Equipment[] = [
      {
        id: "1",
        name: "Compact SSL-1850",
        model: "SSL-1850",
        type: "skid-steer",
        category: "small",
        description: "Perfect for tight spaces and landscaping projects. Operating weight under 2,000 lbs.",
        operatingWeight: 1850,
        liftCapacity: 1200,
        digDepth: null,
        imageUrl: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        specifications: JSON.stringify({
          engine: "25 HP Diesel",
          hydraulicFlow: "12.5 GPM",
          travelSpeed: "7.2 mph",
          bucketCapacity: "0.5 cubic yards"
        }),
        isAvailable: true,
        dailyRate: "225.00",
        weeklyRate: "1125.00",
        monthlyRate: "3375.00"
      },
      {
        id: "2",
        name: "Track SSL-3500",
        model: "SSL-3500T",
        type: "skid-steer",
        category: "mid-size",
        description: "Track-driven for superior traction and stability. Ideal for rough terrain and heavy-duty applications.",
        operatingWeight: 3500,
        liftCapacity: 2100,
        digDepth: null,
        imageUrl: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        specifications: JSON.stringify({
          engine: "45 HP Diesel",
          hydraulicFlow: "18.5 GPM",
          travelSpeed: "6.8 mph",
          bucketCapacity: "0.75 cubic yards"
        }),
        isAvailable: true,
        dailyRate: "385.00",
        weeklyRate: "1925.00",
        monthlyRate: "5775.00"
      },
      {
        id: "3",
        name: "Standard SSL-2800",
        model: "SSL-2800",
        type: "skid-steer",
        category: "mid-size",
        description: "Versatile wheeled skid steer perfect for construction and material handling applications.",
        operatingWeight: 2800,
        liftCapacity: 1800,
        digDepth: null,
        imageUrl: "https://images.unsplash.com/photo-1591123640582-e132b7c19c8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        specifications: JSON.stringify({
          engine: "38 HP Diesel",
          hydraulicFlow: "16.2 GPM",
          travelSpeed: "7.5 mph",
          bucketCapacity: "0.6 cubic yards"
        }),
        isAvailable: true,
        dailyRate: "325.00",
        weeklyRate: "1625.00",
        monthlyRate: "4875.00"
      },
      {
        id: "4",
        name: "BHL-4200 Loader",
        model: "BHL-4200",
        type: "backhoe",
        category: "mid-size",
        description: "Versatile backhoe perfect for excavation and loading operations. Mid-size power and efficiency.",
        operatingWeight: 4200,
        liftCapacity: null,
        digDepth: "12.5",
        imageUrl: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        specifications: JSON.stringify({
          engine: "55 HP Diesel",
          digDepth: "12.5 ft",
          reachLength: "18.2 ft",
          bucketCapacity: "0.8 cubic yards"
        }),
        isAvailable: true,
        dailyRate: "425.00",
        weeklyRate: "2125.00",
        monthlyRate: "6375.00"
      },
      {
        id: "5",
        name: "Compact BHL-3200",
        model: "BHL-3200",
        type: "backhoe",
        category: "small",
        description: "Compact backhoe ideal for smaller excavation projects and tight job sites.",
        operatingWeight: 3200,
        liftCapacity: null,
        digDepth: "10.8",
        imageUrl: "https://images.unsplash.com/photo-1562804473-28ba60cd4a5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        specifications: JSON.stringify({
          engine: "42 HP Diesel",
          digDepth: "10.8 ft",
          reachLength: "16.5 ft",
          bucketCapacity: "0.6 cubic yards"
        }),
        isAvailable: true,
        dailyRate: "365.00",
        weeklyRate: "1825.00",
        monthlyRate: "5475.00"
      },
      {
        id: "6",
        name: "Heavy-Duty BHL-5500",
        model: "BHL-5500",
        type: "backhoe",
        category: "mid-size",
        description: "Heavy-duty backhoe for demanding excavation and construction projects.",
        operatingWeight: 5500,
        liftCapacity: null,
        digDepth: "14.2",
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        specifications: JSON.stringify({
          engine: "68 HP Diesel",
          digDepth: "14.2 ft",
          reachLength: "20.8 ft",
          bucketCapacity: "1.0 cubic yards"
        }),
        isAvailable: true,
        dailyRate: "485.00",
        weeklyRate: "2425.00",
        monthlyRate: "7275.00"
      }
    ];

    equipmentData.forEach(equipment => {
      this.equipment.set(equipment.id, equipment);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllEquipment(): Promise<Equipment[]> {
    return Array.from(this.equipment.values());
  }

  async getEquipmentByType(type: string): Promise<Equipment[]> {
    return Array.from(this.equipment.values()).filter(
      (equipment) => equipment.type === type
    );
  }

  async getEquipmentById(id: string): Promise<Equipment | undefined> {
    return this.equipment.get(id);
  }

  async createEquipment(insertEquipment: InsertEquipment): Promise<Equipment> {
    const id = randomUUID();
    const equipment: Equipment = { 
      ...insertEquipment, 
      id,
      liftCapacity: insertEquipment.liftCapacity ?? null,
      digDepth: insertEquipment.digDepth ?? null,
      dailyRate: insertEquipment.dailyRate ?? null,
      weeklyRate: insertEquipment.weeklyRate ?? null,
      monthlyRate: insertEquipment.monthlyRate ?? null,
      isAvailable: insertEquipment.isAvailable ?? true
    };
    this.equipment.set(id, equipment);
    return equipment;
  }

  async createInquiry(insertInquiry: InsertInquiry): Promise<Inquiry> {
    const id = randomUUID();
    const inquiry: Inquiry = { 
      ...insertInquiry, 
      id,
      phone: insertInquiry.phone ?? null,
      equipmentType: insertInquiry.equipmentType ?? null,
      createdAt: new Date().toISOString()
    };
    this.inquiries.set(id, inquiry);
    return inquiry;
  }

  async getAllInquiries(): Promise<Inquiry[]> {
    return Array.from(this.inquiries.values());
  }
}

export const storage = new MemStorage();
