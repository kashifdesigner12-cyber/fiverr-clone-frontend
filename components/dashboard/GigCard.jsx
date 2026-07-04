"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  Eye,
  ShoppingBag,
  DollarSign,
  Pencil,
  Trash2,
  PauseCircle,
  PlayCircle,
  Edit,
  TrendingUp,
  Clock,
  Users,
  MoreVertical,
  ExternalLink,
} from "lucide-react";

const statusConfig = {
  Active: { label: "Active", color: "bg-emerald-100 text-emerald-700", dotColor: "bg-emerald-500" },
  Paused: { label: "Paused", color: "bg-amber-100 text-amber-700", dotColor: "bg-amber-500" },
  Draft: { label: "Draft", color: "bg-gray-100 text-gray-700", dotColor: "bg-gray-500" },
  Archived: { label: "Archived", color: "bg-red-100 text-red-700", dotColor: "bg-red-500" },
};

export default function GigCard({ gig, onStatusChange, onDelete, onDuplicate }) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const status = statusConfig[gig.status] || statusConfig.Draft;

  const handleDelete = () => {
    if (showDeleteConfirm) {
      setIsDeleting(true);
      setTimeout(() => {
        onDelete?.(gig.id);
        setIsDeleting(false);
        setShowDeleteConfirm(false);
      }, 500);
    } else {
      setShowDeleteConfirm(true);
    }
  };

  // ✅ Only navigate to gig detail when clicking the card (not buttons)
  const handleCardClick = (e) => {
    if (e.target.closest('a') || e.target.closest('button')) {
      return;
    }
    window.location.href = `/gig/${gig.id}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -4 }}
      className="group cursor-pointer rounded-3xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-xl"
      onClick={handleCardClick}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={gig.image || "/images/gig-placeholder.jpg"}
          alt={gig.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Status */}
        <div className="absolute left-4 top-4">
          <span className={`inline-flex items-center gap-1.5 rounded-full ${status.color} px-3 py-1 text-xs font-semibold`}>
            <span className={`h-1.5 w-1.5 rounded-full ${status.dotColor}`} />
            {status.label}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="absolute right-4 top-4 flex gap-2">
          <button
            className="rounded-xl bg-white/90 p-2 shadow-lg backdrop-blur-sm hover:bg-white"
            onClick={(e) => {
              e.stopPropagation();
              window.open(`/gig/${gig.id}`, "_blank");
            }}
          >
            <ExternalLink size={16} className="text-gray-600" />
          </button>
          <button
            className="rounded-xl bg-white/90 p-2 shadow-lg backdrop-blur-sm hover:bg-white"
            onClick={(e) => {
              e.stopPropagation();
              setIsMenuOpen(!isMenuOpen);
            }}
          >
            <MoreVertical size={16} className="text-gray-600" />
          </button>
        </div>

        {/* Menu Dropdown */}
        {isMenuOpen && (
          <div className="absolute right-4 top-14 z-20 w-48 rounded-2xl border border-gray-200 bg-white shadow-xl">
            <div className="py-1">
              <Link
                href={`/seller/edit-gig/${gig.id}`}
                className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
                onClick={(e) => e.stopPropagation()}
              >
                <Edit size={16} className="text-gray-400" />
                Edit Gig
              </Link>
              <button
                className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowDeleteConfirm(true);
                  setIsMenuOpen(false);
                }}
              >
                <Trash2 size={16} />
                Delete Gig
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-bold text-gray-900 line-clamp-2">{gig.title}</h3>

        {/* Rating & Price */}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star size={16} className="fill-amber-400 text-amber-400" />
            <span className="font-semibold">{gig.rating || "New"}</span>
            {gig.reviews > 0 && <span className="text-sm text-gray-400">({gig.reviews})</span>}
          </div>
          <div className="flex items-center font-bold text-emerald-600">
            <DollarSign size={16} />
            {gig.price}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="rounded-xl bg-gray-50 p-2.5 text-center">
            <div className="flex items-center justify-center gap-1 text-xs text-gray-500">
              <Eye size={14} /> Views
            </div>
            <p className="font-bold">{gig.views || 0}</p>
          </div>
          <div className="rounded-xl bg-gray-50 p-2.5 text-center">
            <div className="flex items-center justify-center gap-1 text-xs text-gray-500">
              <ShoppingBag size={14} /> Orders
            </div>
            <p className="font-bold">{gig.orders || 0}</p>
          </div>
          <div className="rounded-xl bg-gray-50 p-2.5 text-center">
            <div className="flex items-center justify-center gap-1 text-xs text-gray-500">
              <TrendingUp size={14} /> Revenue
            </div>
            <p className="font-bold">${gig.revenue || 0}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          <Link
            href={`/seller/edit-gig/${gig.id}`}
            className="col-span-2 flex h-10 items-center justify-center gap-2 rounded-xl bg-emerald-600 text-sm font-semibold text-white hover:bg-emerald-700"
            onClick={(e) => e.stopPropagation()}
          >
            <Edit size={16} /> Edit
          </Link>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onStatusChange?.(gig.id, gig.status === "Active" ? "Paused" : "Active");
            }}
            className={`flex h-10 items-center justify-center rounded-xl text-sm font-semibold transition ${
              gig.status === "Active"
                ? "border-2 border-amber-200 bg-amber-50 text-amber-600 hover:bg-amber-100"
                : "border-2 border-emerald-200 bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
            }`}
          >
            {gig.status === "Active" ? <PauseCircle size={18} /> : <PlayCircle size={18} />}
          </button>
        </div>

        {/* Delete Confirm */}
        <AnimatePresence>
          {showDeleteConfirm && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-3 flex items-center justify-between rounded-xl bg-red-50 p-3"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-xs font-medium text-red-600">Delete this gig?</span>
              <div className="flex gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowDeleteConfirm(false);
                  }}
                  className="rounded-lg px-3 py-1 text-xs font-medium text-gray-500 hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete();
                  }}
                  disabled={isDeleting}
                  className="rounded-lg bg-red-500 px-3 py-1 text-xs font-medium text-white hover:bg-red-600 disabled:opacity-50"
                >
                  {isDeleting ? "..." : "Delete"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3 text-xs text-gray-400">
          <span className="flex items-center gap-1.5"><Clock size={12} /> {gig.createdAt || "2 weeks ago"}</span>
          <span className="flex items-center gap-1.5"><Users size={12} /> {gig.impressions || 0} impressions</span>
        </div>
      </div>
    </motion.div>
  );
}