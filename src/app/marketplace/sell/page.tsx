"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Upload, Plus, X, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "@/lib/toast-utils";
import { apiBaseUrl, defaultUserId } from "@/lib/auth-service";

const CATEGORIES = ["Books", "Electronics", "Hostel Items", "Furniture", "Fashion", "Notes & Materials", "Services", "Other"];
const CONDITIONS = ["New", "Like New", "Good", "Fair"];

export default function SellItemPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [uploadingImages, setUploadingImages] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    category: "Books",
    condition: "Like New",
    location: "Central Campus",
  });

  const handleImageDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    await uploadImages(files);
  };

  const handleImageClick = () => {
    console.log("Image click triggered, opening file picker");
    fileInputRef.current?.click();
  };

  const handleFileInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log("File input changed, files:", e.target.files);
    const files = Array.from(e.target.files || []);
    console.log("Extracted files:", files);
    if (files.length > 0) {
      await uploadImages(files);
    }
    // Reset file input
    e.target.value = "";
  };

  const uploadImages = async (files: File[]) => {
    if (images.length + files.length > 4) {
      toast({
        title: "Too Many Images",
        description: "Maximum 4 images allowed",
        type: "error",
      });
      return;
    }

    setUploadingImages(true);

    try {
      const formDataUpload = new FormData();
      files.forEach(file => {
        formDataUpload.append("images", file);
      });

      console.log("Uploading to:", `${apiBaseUrl}/api/uploads/multiple`);
      
      const response = await fetch(`${apiBaseUrl}/api/uploads/multiple`, {
        method: "POST",
        body: formDataUpload,
      });

      const data = await response.json();
      
      if (!response.ok) {
        console.error("Upload error response:", data);
        throw new Error(data.error || "Upload failed");
      }

      setImages([...images, ...data.imageUrls]);

      toast({
        title: "Success",
        description: `${files.length} image(s) uploaded successfully`,
        type: "success",
      });
    } catch (error) {
      console.error("Upload error:", error);
      toast({
        title: "Upload Failed",
        description: error instanceof Error ? error.message : "Failed to upload images. Please try again.",
        type: "error",
      });
    } finally {
      setUploadingImages(false);
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.description || !formData.price) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        type: "error",
      });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${apiBaseUrl}/api/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          price: parseFloat(formData.price),
          category: formData.category,
          condition: formData.condition,
          images: images.length > 0 ? images : ["📦"],
          sellerId: defaultUserId,
          sellerName: "Test User",
          location: formData.location,
        }),
      });

      if (!response.ok) throw new Error("Failed to create listing");

      const data = await response.json();
      toast({
        title: "Success",
        description: "Your item has been listed!",
        type: "success",
      });

      router.push(`/marketplace/product/${data.product._id}`);
    } catch (error) {
      console.error("Error creating product:", error);
      toast({
        title: "Error",
        description: "Failed to create listing. Please try again.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-24 pb-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Sell Your Item</h1>
          <p className="text-slate-400">Create a new listing in just a few steps</p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          {/* Image Upload */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-slate-700/50 rounded-2xl p-8"
          >
            <label className="block text-white font-semibold mb-4">Product Images</label>

            {/* Drop Zone */}
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleImageDrop}
              onClick={handleImageClick}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                uploadingImages
                  ? "border-slate-600/50 bg-slate-800/30"
                  : "border-slate-700/50 hover:border-indigo-500/50"
              }`}
            >
              {uploadingImages ? (
                <>
                  <Loader2 className="mx-auto mb-3 text-slate-400 animate-spin" size={32} />
                  <p className="text-slate-300 font-medium mb-1">Uploading images...</p>
                </>
              ) : (
                <>
                  <Upload className="mx-auto mb-3 text-slate-400" size={32} />
                  <p className="text-slate-300 font-medium mb-1">Drag and drop images here</p>
                  <p className="text-slate-500 text-sm">or click to select (Max 4 images, 5MB each)</p>
                </>
              )}
            </div>

            {/* Hidden File Input */}
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileInputChange}
              className="hidden"
            />

            {/* Image Preview */}
            {images.length > 0 && (
              <div className="grid grid-cols-4 gap-4 mt-6">
                {images.map((image, idx) => (
                  <div key={idx} className="relative bg-slate-700/50 rounded-lg h-24 overflow-hidden group">
                    <img
                      src={`${apiBaseUrl}${image}`}
                      alt={`Upload ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="absolute top-1 right-1 p-1 bg-red-500/80 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={16} className="text-white" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <p className="text-sm text-slate-500 mt-4">{images.length}/4 images added</p>
          </motion.div>

          {/* Title */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <label className="block text-white font-semibold mb-2">Item Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g., Advanced Calculus Textbook"
              maxLength={100}
              className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-colors"
            />
            <p className="text-sm text-slate-500 mt-1">{formData.title.length}/100</p>
          </motion.div>

          {/* Description */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <label className="block text-white font-semibold mb-2">Description *</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe your item in detail..."
              maxLength={500}
              rows={5}
              className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-colors resize-none"
            />
            <p className="text-sm text-slate-500 mt-1">{formData.description.length}/500</p>
          </motion.div>

          {/* Price */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <label className="block text-white font-semibold mb-2">Price (KES) *</label>
            <input
              type="number"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              placeholder="0"
              min="0"
              className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-colors"
            />
          </motion.div>

          {/* Category and Condition */}
          <div className="grid md:grid-cols-2 gap-4">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
              <label className="block text-white font-semibold mb-2">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              <label className="block text-white font-semibold mb-2">Condition</label>
              <select
                value={formData.condition}
                onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
              >
                {CONDITIONS.map((cond) => (
                  <option key={cond} value={cond}>
                    {cond}
                  </option>
                ))}
              </select>
            </motion.div>
          </div>

          {/* Location */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
            <label className="block text-white font-semibold mb-2">Location</label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="Central Campus"
              className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-colors"
            />
          </motion.div>

          {/* Submit */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Publishing...
              </>
            ) : (
              <>
                <Plus size={20} />
                Publish Listing
              </>
            )}
          </motion.button>
        </motion.form>
      </div>
    </main>
  );
}
