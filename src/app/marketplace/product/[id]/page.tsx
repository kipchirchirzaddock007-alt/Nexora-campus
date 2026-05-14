"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Heart, MessageCircle, Share2, MapPin, Star, Shield, Loader2 } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "@/lib/toast-utils";
import { apiBaseUrl, defaultUserId } from "@/lib/auth-service";
import { io } from "socket.io-client";

interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  condition: string;
  images: string[];
  sellerName: string;
  sellerId: string;
  location: string;
  availability: boolean;
  createdAt: string;
}

export default function ProductDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [bookmarkId, setBookmarkId] = useState<string | null>(null);
  const [socket, setSocket] = useState<any>(null);

  useEffect(() => {
    fetchProduct();

    // Initialize socket connection
    const socketConnection = io(apiBaseUrl);
    setSocket(socketConnection);

    return () => {
      socketConnection.disconnect();
    };
  }, [productId]);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`${apiBaseUrl}/api/products/${productId}`);
      if (!response.ok) throw new Error("Product not found");
      const data = await response.json();
      setProduct(data.product);

      // Check if bookmarked
      const bookmarkResponse = await fetch(
        `${apiBaseUrl}/api/bookmarks/check?userId=${defaultUserId}&productId=${productId}`
      );
      if (bookmarkResponse.ok) {
        const bookmarkData = await bookmarkResponse.json();
        setIsBookmarked(bookmarkData.isBookmarked);
        setBookmarkId(bookmarkData.bookmarkId);
      }
    } catch (error) {
      console.error("Error fetching product:", error);
      toast({
        title: "Error",
        description: "Product not found",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleBookmark = async () => {
    if (isBookmarked && bookmarkId) {
      try {
        const response = await fetch(`${apiBaseUrl}/api/bookmarks/${bookmarkId}`, {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId }),
        });
        if (response.ok) {
          setIsBookmarked(false);
          setBookmarkId(null);
          toast({
            title: "Removed",
            description: "Item removed from bookmarks",
            type: "success",
          });
        }
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to remove bookmark",
          type: "error",
        });
      }
    } else if (!isBookmarked && product) {
      try {
        const response = await fetch(`${apiBaseUrl}/api/bookmarks`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: defaultUserId,
            productId: product._id,
            productTitle: product.title,
            price: product.price,
            image: product.images?.[0] || "📦",
          }),
        });
        if (response.ok) {
          const data = await response.json();
          setIsBookmarked(true);
          setBookmarkId(data.bookmark._id);
          toast({
            title: "Saved",
            description: "Item added to bookmarks",
            type: "success",
          });
        }
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to bookmark item",
          type: "error",
        });
      }
    }
  };

  const handleContactSeller = async () => {
    if (!product) return;

    try {
      const response = await fetch(`${apiBaseUrl}/api/conversations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId1: defaultUserId,
          userId1Name: "Test User",
          userId2: product.sellerId,
          userId2Name: product.sellerName,
          productId: product._id,
          productTitle: product.title,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        router.push(`/marketplace/messages/${data.conversation._id}`);

        // Emit notification to seller
        if (socket) {
          socket.emit("contact-seller", {
            sellerId: product.sellerId,
            buyerId: defaultUserId,
            productId: product._id,
            productTitle: product.title,
          });
        }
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
          <p className="text-slate-400">Loading product...</p>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-lg">Product not found</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-24 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur border border-slate-700/50 rounded-2xl p-8 flex items-center justify-center h-96 overflow-hidden"
          >
            {product.images?.[0] ? (
              <img
                src={product.images[0].startsWith("http") ? product.images[0] : `${apiBaseUrl}${product.images[0]}`}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-9xl">📦</span>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <p className="text-sm font-medium text-indigo-400 mb-2">{product.category}</p>
            <h1 className="text-4xl font-bold text-white mb-4">{product.title}</h1>

            {/* Price */}
            <div className="mb-6">
              <p className="text-5xl font-bold text-indigo-400">KES {product.price}</p>
              <p className="text-slate-400 mt-1">{product.condition}</p>
            </div>

            {/* Description */}
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">{product.description}</p>

            {/* Details */}
            <div className="space-y-3 mb-8 pb-8 border-b border-slate-700/50">
              <div className="flex items-center gap-3 text-slate-300">
                <MapPin size={20} className="text-indigo-400" />
                <span>{product.location}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Shield size={20} className="text-indigo-400" />
                <span>{product.availability ? "Available" : "Sold"}</span>
              </div>
            </div>

            {/* Seller Info */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-xl p-4 mb-8"
            >
              <p className="text-sm text-slate-400 mb-2">Seller</p>
              <Link href={`/marketplace/seller/${product.sellerId}`}>
                <p className="text-lg font-semibold text-white hover:text-indigo-300 transition-colors cursor-pointer mb-2">
                  {product.sellerName}
                </p>
              </Link>
              <div className="flex gap-2 items-center text-sm text-slate-400">
                <Star size={16} className="text-yellow-400" fill="currentColor" />
                <span>4.8 rating • 24 sold</span>
              </div>
            </motion.div>

            {/* Actions */}
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleContactSeller}
                className="flex-1 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle size={20} />
                Contact Seller
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBookmark}
                className={`px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors ${
                  isBookmarked
                    ? "bg-red-500/20 border border-red-500/50 text-red-400"
                    : "bg-slate-800/50 border border-slate-700/50 text-slate-300 hover:border-indigo-500/50"
                }`}
              >
                <Heart size={20} fill={isBookmarked ? "currentColor" : "none"} />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
