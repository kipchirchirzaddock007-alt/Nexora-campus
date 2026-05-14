import { Request, Response } from "express";
import Product from "../models/Product";

// Get all products with optional filtering
export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const { category, search, sort, sellerId, limit } = req.query;
    const filter: any = { availability: true };

    if (category && category !== "all") {
      filter.category = category;
    }

    if (sellerId) {
      filter.sellerId = sellerId;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    let query = Product.find(filter);

    if (sort === "price-low") {
      query = query.sort({ price: 1 });
    } else if (sort === "price-high") {
      query = query.sort({ price: -1 });
    } else {
      query = query.sort({ createdAt: -1 });
    }

    if (limit) {
      query = query.limit(parseInt(limit as string));
    }

    let products = await query;

    // Seed sample products if empty
    if (products.length === 0) {
      const sampleProducts = [
        {
          title: "Advanced Calculus Textbook",
          description: "Complete guide to multivariable calculus with exercises and solutions.",
          price: 2500,
          category: "Books" as const,
          condition: "Like New" as const,
          images: ["📚"],
          sellerId: "seller-1",
          sellerName: "John Smith",
          university: "Nexora University",
          location: "Central Campus",
          availability: true,
          bookmarkCount: 8,
        },
        {
          title: "HP Pavilion Laptop",
          description: "Intel i7, 16GB RAM, 512GB SSD. Excellent condition, rarely used.",
          price: 45000,
          category: "Electronics" as const,
          condition: "Good" as const,
          images: ["💻"],
          sellerId: "seller-2",
          sellerName: "Sarah Johnson",
          university: "Nexora University",
          location: "Tech Building",
          availability: true,
          bookmarkCount: 12,
        },
        {
          title: "Hostel Chair - Ergonomic",
          description: "Adjustable office chair, perfect for studying. Minor wear.",
          price: 5000,
          category: "Hostel Items" as const,
          condition: "Good" as const,
          images: ["🪑"],
          sellerId: "seller-3",
          sellerName: "Alex Chen",
          university: "Nexora University",
          location: "North Hostel",
          availability: true,
          bookmarkCount: 5,
        },
        {
          title: "Engineering Drawing Tools Set",
          description: "Complete set with compass, scale, protractor, and more.",
          price: 2000,
          category: "Notes & Materials" as const,
          condition: "Like New" as const,
          images: ["📐"],
          sellerId: "seller-4",
          sellerName: "Michael Brown",
          university: "Nexora University",
          location: "Engineering Block",
          availability: true,
          bookmarkCount: 3,
        },
        {
          title: "Nike Air Max Sneakers",
          description: "Size 10, worn 3 times, like new condition.",
          price: 5500,
          category: "Fashion" as const,
          condition: "Like New" as const,
          images: ["👟"],
          sellerId: "seller-5",
          sellerName: "Emma Wilson",
          university: "Nexora University",
          location: "South Campus",
          availability: true,
          bookmarkCount: 9,
        },
        {
          title: "Physics Lecture Notes - Semester 1",
          description: "Complete handwritten notes with diagrams and solved problems.",
          price: 1500,
          category: "Notes & Materials" as const,
          condition: "Good" as const,
          images: ["📝"],
          sellerId: "seller-1",
          sellerName: "John Smith",
          university: "Nexora University",
          location: "Central Campus",
          availability: true,
          bookmarkCount: 6,
        },
        {
          title: "Wooden Study Desk",
          description: "Spacious desk with drawers, perfect for dorm room.",
          price: 8000,
          category: "Furniture" as const,
          condition: "Fair" as const,
          images: ["🪑"],
          sellerId: "seller-6",
          sellerName: "Lisa Park",
          university: "Nexora University",
          location: "West Campus",
          availability: true,
          bookmarkCount: 4,
        },
        {
          title: "Tutoring Services - Math & Physics",
          description: "Expert tutor with 5+ years experience. First session free!",
          price: 2000,
          category: "Services" as const,
          condition: "New" as const,
          images: ["👨‍🎓"],
          sellerId: "seller-7",
          sellerName: "Prof. David Kumar",
          university: "Nexora University",
          location: "Online",
          availability: true,
          bookmarkCount: 7,
        },
      ];

      products = await Product.insertMany(sampleProducts);
    }

    res.status(200).json({ success: true, products });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get single product
export const getProductById = async (req: Request, res: Response) => {
  try {
    const { productId } = req.params;
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ success: false, error: "Product not found" });
    }

    res.status(200).json({ success: true, product });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Create product
export const createProduct = async (req: Request, res: Response) => {
  try {
    const { title, description, price, category, condition, images, sellerId, sellerName, location } = req.body;

    if (!title || !description || !price || !category || !condition || !sellerId || !sellerName || !location) {
      return res.status(400).json({ success: false, error: "Missing required fields" });
    }

    const newProduct = new Product({
      title,
      description,
      price,
      category,
      condition,
      images: images || [],
      sellerId,
      sellerName,
      location,
      university: "Nexora University",
      availability: true,
    });

    await newProduct.save();
    res.status(201).json({ success: true, product: newProduct });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update product
export const updateProduct = async (req: Request, res: Response) => {
  try {
    const { productId } = req.params;
    const updates = req.body;

    const product = await Product.findByIdAndUpdate(productId, updates, { new: true });

    if (!product) {
      return res.status(404).json({ success: false, error: "Product not found" });
    }

    res.status(200).json({ success: true, product });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Delete product
export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { productId } = req.params;

    const product = await Product.findByIdAndDelete(productId);
    if (!product) {
      return res.status(404).json({ success: false, error: "Product not found" });
    }

    res.status(200).json({ success: true, message: "Product deleted" });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get products by seller
export const getProductsBySeller = async (req: Request, res: Response) => {
  try {
    const { sellerId } = req.params;

    const products = await Product.find({ sellerId }).sort({ createdAt: -1 });

    res.status(200).json({ success: true, products });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};
