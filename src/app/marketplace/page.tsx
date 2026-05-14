"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Filter, Plus, Heart, MapPin, Star, Loader2 } from "lucide-react";
import Link from "next/link";
import { toast } from "@/lib/toast-utils";
import { apiBaseUrl, defaultUserId } from "@/lib/auth-service";

interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  condition: string;
  images: string[];
  sellerName: string;
  location: string;
  bookmarkCount: number;
}

const CATEGORIES = ["All", "Books", "Electronics", "Hostel Items", "Furniture", "Fashion", "Notes & Materials", "Services", "Other"];

export default function MarketplacePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [bookmarkedItems, setBookmarkedItems] = useState<Set<string>>(new Set());

  useEffect(() => {
    fetchProducts();
    fetchBookmarks();
  }, []);

  const fetchProducts = async () => {
    try {
      const params = new URLSearchParams();
      if (selectedCategory !== "All") params.append("category", selectedCategory);
      if (searchQuery) params.append("search", searchQuery);
      if (sortBy) params.append("sort", sortBy);

      const response = await fetch(`${apiBaseUrl}/api/products?${params.toString()}`);
      if (!response.ok) throw new Error("Failed to fetch products");
      const data = await response.json();
      setProducts(data.products || []);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast({
        title: "Error",
        description: "Failed to load products. Using sample data.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchBookmarks = async () => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/bookmarks/user/${defaultUserId}`);
      if (response.ok) {
        const data = await response.json();
        setBookmarkedItems(new Set(data.bookmarks?.map((b: any) => b.productId) || []));
      }
    } catch (error) {
      console.error("Error fetching bookmarks:", error);
    }
  };

  const handleBookmark = async (product: Product) => {
    if (bookmarkedItems.has(product._id)) {
      toast({
        title: "Already Saved",
        description: "This item is already in your bookmarks",
        type: "info",
      });
      return;
    }

    try {
      const response = await fetch(`${apiBaseUrl}/api/bookmarks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: defaultUserId,
          productId: product._id,
          productTitle: product.title,
          price: product.price,
          image: product.images[0] || "📦",
        }),
      });

      if (!response.ok) throw new Error("Failed to bookmark");
      
      setBookmarkedItems((prev) => new Set([...prev, product._id]));
      toast({
        title: "Saved",
        description: "Item added to your bookmarks",
        type: "success",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save item",
        type: "error",
      });
    }
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts();
    }, 300);
    return () => clearTimeout(timer);
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-2">Nexora Marketplace</h1>
          <p className="text-slate-400">Buy and sell items from fellow students</p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 space-y-4"
        >
          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Search items, categories, sellers..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 transition-colors"
              />
            </div>
            <Link
              href="/marketplace/sell"
              className="px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <Plus size={20} />
              <span>Sell Item</span>
            </Link>
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-800/50 border border-slate-700/50 text-slate-300 hover:border-indigo-500/50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex gap-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-slate-300 focus:outline-none focus:border-indigo-500/50"
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center justify-center py-12"
          >
            <div className="flex items-center gap-3">
              <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
              <p className="text-slate-400">Loading products...</p>
            </div>
          </motion.div>
        )}

        {/* Products Grid */}
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {products.map((product, idx) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Link href={`/marketplace/product/${product._id}`}>
                  <div className="group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-slate-700/50 rounded-xl overflow-hidden hover:border-indigo-500/30 transition-all cursor-pointer h-full flex flex-col">
                    {/* Image */}
                    <div className="relative bg-gradient-to-br from-indigo-500/10 to-purple-500/10 h-48 flex items-center justify-center overflow-hidden">
                      {product.images?.[0] ? (
                        <img
                          src={product.images[0].startsWith("http") ? product.images[0] : `${apiBaseUrl}${product.images[0]}`}
                          alt={product.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-5xl">📦</span>
                      )}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                    </div>

                    {/* Content */}
                    <div className="p-4 flex-1 flex flex-col">
                      <div className="flex justify-between items-start gap-2 mb-2">
                        <div className="flex-1">
                          <p className="text-xs font-medium text-indigo-400 mb-1">{product.category}</p>
                          <h3 className="font-bold text-white group-hover:text-indigo-300 transition-colors line-clamp-2">
                            {product.title}
                          </h3>
                        </div>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            handleBookmark(product);
                          }}
                          className={`flex-shrink-0 p-2 rounded-lg transition-colors ${
                            bookmarkedItems.has(product._id)
                              ? "bg-red-500/20 text-red-400"
                              : "bg-slate-700/50 text-slate-400 hover:bg-indigo-600/20 hover:text-indigo-400"
                          }`}
                        >
                          <Heart size={18} fill={bookmarkedItems.has(product._id) ? "currentColor" : "none"} />
                        </button>
                      </div>

                      <p className="text-sm text-slate-400 mb-3 line-clamp-2">{product.description}</p>

                      {/* Price */}
                      <div className="mb-3">
                        <p className="text-2xl font-bold text-indigo-400">KES {product.price}</p>
                      </div>

                      {/* Seller Info */}
                      <div className="space-y-2 border-t border-slate-700/50 pt-3 mt-auto">
                        <p className="text-sm text-slate-300">{product.sellerName}</p>
                        <div className="flex items-center gap-1 text-xs text-slate-500">
                          <MapPin size={14} />
                          {product.location}
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}

        {!loading && products.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-slate-400 text-lg">No items found matching your search</p>
          </motion.div>
        )}
      </div>
    </main>
  );
}
