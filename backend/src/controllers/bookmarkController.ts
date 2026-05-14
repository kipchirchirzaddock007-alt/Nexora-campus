import { Request, Response } from "express";
import Bookmark from "../models/Bookmark";
import Product from "../models/Product";

// Get bookmarks for a user
export const getUserBookmarks = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    const bookmarks = await Bookmark.find({ userId }).sort({ createdAt: -1 });

    res.status(200).json({ success: true, bookmarks });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Add bookmark
export const addBookmark = async (req: Request, res: Response) => {
  try {
    const { userId, productId, productTitle, price, image } = req.body;

    if (!userId || !productId || !productTitle) {
      return res.status(400).json({ success: false, error: "Missing required fields" });
    }

    // Check if already bookmarked
    const existing = await Bookmark.findOne({ userId, productId });
    if (existing) {
      return res.status(400).json({ success: false, error: "Already bookmarked" });
    }

    const bookmark = new Bookmark({
      userId,
      productId,
      productTitle,
      price,
      image,
    });

    await bookmark.save();

    // Update product bookmark count
    await Product.findByIdAndUpdate(productId, { $inc: { bookmarkCount: 1 } });

    res.status(201).json({ success: true, bookmark });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Remove bookmark
export const removeBookmark = async (req: Request, res: Response) => {
  try {
    const { bookmarkId } = req.params;
    const { productId } = req.body;

    const bookmark = await Bookmark.findByIdAndDelete(bookmarkId);

    if (!bookmark) {
      return res.status(404).json({ success: false, error: "Bookmark not found" });
    }

    // Update product bookmark count
    if (productId) {
      await Product.findByIdAndUpdate(productId, { $inc: { bookmarkCount: -1 } });
    }

    res.status(200).json({ success: true, message: "Bookmark removed" });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Check if product is bookmarked
export const isBookmarked = async (req: Request, res: Response) => {
  try {
    const { userId, productId } = req.query;

    const bookmark = await Bookmark.findOne({ userId, productId });

    res.status(200).json({ success: true, isBookmarked: !!bookmark, bookmarkId: bookmark?._id });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
};
