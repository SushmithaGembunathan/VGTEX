import { 
  type User, 
  type UpsertUser,
  type Product,
  type InsertProduct,
  type CartItem,
  type InsertCartItem,
  type Order,
  type InsertOrder
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods (adapted from Replit Auth blueprint)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Product methods
  getAllProducts(): Promise<Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;

  // Cart methods
  getCartItems(sessionId: string): Promise<(CartItem & { product: Product })[]>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItemQuantity(id: string, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: string): Promise<boolean>;
  clearCart(sessionId: string): Promise<void>;

  // Order methods
  createOrder(order: InsertOrder): Promise<Order>;
  getOrderById(id: string): Promise<Order | undefined>;
  getOrdersBySession(sessionId: string): Promise<Order[]>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;
  private cartItems: Map<string, CartItem>;
  private orders: Map<string, Order>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.cartItems = new Map();
    this.orders = new Map();
    this.seedProducts();
  }

  private seedProducts() {
    const sampleProducts: Product[] = [
      {
        id: randomUUID(),
        name: "Peacock Blue Silk Saree with Golden Zari",
        description: "Exquisite peacock blue silk saree featuring intricate golden zari embroidery work",
        price: "8999",
        category: "Silk",
        images: ["/placeholder-silk.jpg"],
        stock: 8,
        material: "Pure Silk with Zari Work",
        dimensions: "5.5 meters length, 1.2 meters blouse piece",
        care: "Dry clean only",
        features: ["100% Pure Silk", "Hand-woven Zari", "Includes Blouse Piece"],
        createdAt: new Date()
      },
      {
        id: randomUUID(),
        name: "Pink Cotton Saree with Floral Print",
        description: "Beautiful soft pink cotton saree with delicate floral prints",
        price: "3499",
        category: "Cotton",
        images: ["/placeholder-cotton.jpg"],
        stock: 12,
        material: "Premium Cotton",
        dimensions: "5.5 meters length, 0.8 meters blouse piece",
        care: "Machine wash gentle",
        features: ["100% Cotton", "Breathable Fabric", "Daily Wear"],
        createdAt: new Date()
      },
      {
        id: randomUUID(),
        name: "Emerald Designer Saree with Sequins",
        description: "Luxurious designer saree in emerald green with heavy sequin work",
        price: "15999",
        category: "Designer",
        images: ["/placeholder-designer.jpg"],
        stock: 5,
        material: "Georgette with Sequin Embellishment",
        dimensions: "6 meters length, 1 meter blouse piece",
        care: "Dry clean only",
        features: ["Designer Collection", "Heavy Work", "Bridal Wear"],
        createdAt: new Date()
      }
    ];

    sampleProducts.forEach(product => {
      this.products.set(product.id, product);
    });
  }

  // User methods (adapted from Replit Auth blueprint)
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const existing = this.users.get(userData.id!);
    
    if (existing) {
      const updated: User = {
        ...existing,
        ...userData,
        id: userData.id!,
        updatedAt: new Date(),
      };
      this.users.set(updated.id, updated);
      return updated;
    }

    const newUser: User = {
      id: userData.id || randomUUID(),
      email: userData.email || null,
      firstName: userData.firstName || null,
      lastName: userData.lastName || null,
      profileImageUrl: userData.profileImageUrl || null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(newUser.id, newUser);
    return newUser;
  }

  // Product methods
  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProductById(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    if (category === 'all') {
      return this.getAllProducts();
    }
    return Array.from(this.products.values()).filter(
      p => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const newProduct: Product = {
      id,
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      images: product.images || [],
      stock: product.stock || 0,
      material: product.material || null,
      dimensions: product.dimensions || null,
      care: product.care || null,
      features: product.features || null,
      createdAt: new Date()
    };
    this.products.set(id, newProduct);
    return newProduct;
  }

  async updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;

    const updated = { ...product, ...updates };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  // Cart methods
  async getCartItems(sessionId: string): Promise<(CartItem & { product: Product })[]> {
    const items = Array.from(this.cartItems.values()).filter(
      item => item.sessionId === sessionId
    );

    return items.map(item => {
      const product = this.products.get(item.productId);
      if (!product) throw new Error(`Product ${item.productId} not found`);
      return { ...item, product };
    });
  }

  async addToCart(item: InsertCartItem): Promise<CartItem> {
    const existing = Array.from(this.cartItems.values()).find(
      ci => ci.sessionId === item.sessionId && ci.productId === item.productId
    );

    if (existing) {
      existing.quantity += (item.quantity || 1);
      this.cartItems.set(existing.id, existing);
      return existing;
    }

    const id = randomUUID();
    const newItem: CartItem = {
      id,
      sessionId: item.sessionId,
      productId: item.productId,
      quantity: item.quantity || 1,
      createdAt: new Date()
    };
    this.cartItems.set(id, newItem);
    return newItem;
  }

  async updateCartItemQuantity(id: string, quantity: number): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (!item) return undefined;

    item.quantity = quantity;
    this.cartItems.set(id, item);
    return item;
  }

  async removeFromCart(id: string): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(sessionId: string): Promise<void> {
    const items = Array.from(this.cartItems.entries()).filter(
      ([_, item]) => item.sessionId === sessionId
    );
    items.forEach(([id]) => this.cartItems.delete(id));
  }

  // Order methods
  async createOrder(order: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const newOrder: Order = {
      id,
      sessionId: order.sessionId,
      items: order.items,
      totalAmount: order.totalAmount,
      status: order.status || 'pending',
      stripePaymentIntentId: order.stripePaymentIntentId || null,
      createdAt: new Date()
    };
    this.orders.set(id, newOrder);
    return newOrder;
  }

  async getOrderById(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async getOrdersBySession(sessionId: string): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(
      order => order.sessionId === sessionId
    );
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (!order) return undefined;

    order.status = status;
    this.orders.set(id, order);
    return order;
  }
}

export const storage = new MemStorage();
