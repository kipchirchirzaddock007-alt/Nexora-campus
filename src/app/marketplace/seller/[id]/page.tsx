"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Star, MapPin, MessageCircle, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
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
  location: string;
  availability: boolean;
  createdAt: string;
}

interface Seller {
  sellerId: string;
  sellerName: string;
  location: string;
  rating: number;
  totalSold: number;
  joinDate: string;
}

export default function SellerProfilePage() {
  const params = useParams();
  const sellerId = params.id as string;

  const [seller, setSeller] = useState<Seller | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSellerData();
  }, [sellerId]);

  const fetchSellerData = async () => {
    try {
      // Fetch seller's products
      const productsResponse = await fetch(`${apiBaseUrl}/api/products?sellerId=${sellerId}`);
      if (!productsResponse.ok) throw new Error("Failed to fetch seller products");

      const productsData = await productsResponse.json();
      setProducts(productsData.products || []);

      // Create seller info from first product (in a real app, this would be a separate endpoint)
      if (productsData.products && productsData.products.length > 0) {
        const firstProduct = productsData.products[0];
        setSeller({
          sellerId: firstProduct.sellerId,
          sellerName: firstProduct.sellerName,
          location: firstProduct.location,
          rating: 4.8,
          totalSold: 24,
          joinDate: "January 2024",
        });
      }
    } catch (error) {
      console.error("Error fetching seller data:", error);
      toast({
        title: "Error",
        description: "Failed to load seller profile",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleContactSeller = async () => {
    if (!seller) return;

    try {
      const response = await fetch(`${apiBaseUrl}/api/conversations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId1: defaultUserId,
          userId1Name: "Test User",
          userId2: seller.sellerId,
          userId2Name: seller.sellerName,
          productId: null,
          productTitle: null,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        // Redirect to messages or show success
        toast({
          title: "Conversation Started",
          description: "You can now message this seller",
          type: "success",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to start conversation",
        type: "error",
      });
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-24 pb-12 flex items-center justify-center">
        <div className="flex items-center gap-3">
          <Loader2 className="h-6 w-6 animate-spin text-indigo-400" />
          <p className="text-slate-400">Loading seller profile...</p>
        </div>
      </main>
    );
  }

  if (!seller) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-lg">Seller not found</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-24 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link
            href="/marketplace"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft size={20} />
            Back to Marketplace
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">Seller Profile</h1>
        </motion.div>

        {/* Seller Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-slate-700/50 rounded-2xl p-8 mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-300 text-3xl">
              👤
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white mb-2">{seller.sellerName}</h2>
              <div className="flex flex-wrap items-center gap-4 text-slate-300 mb-4">
                <div className="flex items-center gap-1">
                  <Star size={16} className="text-yellow-400" fill="currentColor" />
                  <span>{seller.rating} rating</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin size={16} />
                  <span>{seller.location}</span>
                </div>
                <span>{seller.totalSold} items sold</span>
                <span>Joined {seller.joinDate}</span>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleContactSeller}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold flex items-center gap-2 transition-colors"
            >
              <MessageCircle size={20} />
              Contact Seller
            </motion.button>
          </div>
        </motion.div>

        {/* Seller's Listings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold text-white mb-6">
            {seller.sellerName}'s Listings ({products.length})
          </h3>

          {products.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                        </div>

                        <p className="text-sm text-slate-400 mb-3 line-clamp-2">{product.description}</p>

                        {/* Price */}
                        <div className="mb-3">
                          <p className="text-2xl font-bold text-indigo-400">KES {product.price}</p>
                          <p className="text-xs text-slate-500">{product.condition}</p>
                        </div>

                        {/* Location */}
                        <div className="flex items-center gap-1 text-xs text-slate-500 mt-auto">
                          <MapPin size={14} />
                          {product.location}
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-slate-400 text-lg">No listings from this seller</p>
            </div>
          )}
        </motion.div>
      </div>
    </main>
  );
}