import mongoose, { Schema, Document } from "mongoose";

export interface IProduct extends Document {
  title: string;
  description: string;
  price: number;
  category: "Books" | "Electronics" | "Hostel Items" | "Furniture" | "Fashion" | "Notes & Materials" | "Services" | "Other";
  condition: "New" | "Like New" | "Good" | "Fair";
  images: string[];
  sellerId: string;
  sellerName: string;
  university: string;
  location: string;
  availability: boolean;
  bookmarkCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProduct>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    category: {
      type: String,
      enum: ["Books", "Electronics", "Hostel Items", "Furniture", "Fashion", "Notes & Materials", "Services", "Other"],
      required: true,
    },
    condition: {
      type: String,
      enum: ["New", "Like New", "Good", "Fair"],
      required: true,
    },
    images: [String],
    sellerId: {
      type: String,
      required: true,
    },
    sellerName: {
      type: String,
      required: true,
    },
    university: {
      type: String,
      default: "Nexora University",
    },
    location: {
      type: String,
      required: true,
    },
    availability: {
      type: Boolean,
      default: true,
    },
    bookmarkCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IProduct>("Product", productSchema);
