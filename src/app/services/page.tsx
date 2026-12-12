"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  MapPin,
  Clock,
  Star,
  Users,
  Filter,
  Sparkles,
  X,
  Ticket,
  ArrowRight,
} from "lucide-react";
import { businesses, categories, type Category, type Business } from "@/lib/mockData";
import { useTheme } from "@/context/ThemeContext";
import { cn } from "@/lib/utils";
import Footer from "@/components/Footer";
import CategoryIllustration from "@/components/illustrations/CategoryIllustration";
import { FloatingOrb, GridPattern, AbstractShape } from "@/components/illustrations/DecorativeElements";

const categoryIcons: Record<Category, string> = {
  Hospital: "🏥",
  Clinic: "🩺",
  Pharmacy: "💊",
  Restaurant: "🍽️",
  Bank: "🏦",
  Salon: "💇",
  Office: "🏢",
};

const categoryColors: Record<Category, string> = {
  Hospital: "from-blue-500 to-blue-600",
  Clinic: "from-emerald-500 to-emerald-600",
  Pharmacy: "from-amber-500 to-amber-600",
  Restaurant: "from-red-500 to-red-600",
  Bank: "from-indigo-500 to-indigo-600",
  Salon: "from-pink-500 to-pink-600",
  Office: "from-violet-500 to-violet-600",
};

const categoryBg: Record<Category, string> = {
  Hospital: "from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/20",
  Clinic: "from-emerald-50 to-emerald-100 dark:from-emerald-950/30 dark:to-emerald-900/20",
  Pharmacy: "from-amber-50 to-amber-100 dark:from-amber-950/30 dark:to-amber-900/20",
  Restaurant: "from-red-50 to-red-100 dark:from-red-950/30 dark:to-red-900/20",
  Bank: "from-indigo-50 to-indigo-100 dark:from-indigo-950/30 dark:to-indigo-900/20",
  Salon: "from-pink-50 to-pink-100 dark:from-pink-950/30 dark:to-pink-900/20",
  Office: "from-violet-50 to-violet-100 dark:from-violet-950/30 dark:to-violet-900/20",
};

export default function ServicesPage() {
  const { isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);

  const filteredBusinesses = useMemo(() => {
    return businesses.filter((b) => {
      const matchesSearch =
        searchQuery === "" ||
        b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.city.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === null || b.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const getRatingStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating - fullStars >= 0.5;
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(
          <Star key={i} className="w-3.5 h-3.5 fill-[var(--color-accent)] text-[var(--color-accent)]" />
        );
      } else if (i === fullStars && hasHalf) {
        stars.push(
          <div key={i} className="relative w-3.5 h-3.5">
            <Star className="absolute inset-0 w-3.5 h-3.5 text-gray-300" />
            <div className="absolute inset-0 w-1/2 overflow-hidden">
              <Star className="w-3.5 h-3.5 fill-[var(--color-accent)] text-[var(--color-accent)]" />
            </div>
          </div>
        );
      } else {
        stars.push(
          <Star key={i} className="w-3.5 h-3.5 text-gray-300 dark:text-gray-600" />
        );
      }
    }
    return stars;
  };

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{ backgroundColor: "var(--bg-primary)", color: "var(--text-primary)" }}
    >
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: isDark
              ? "linear-gradient(135deg, #1a0a3e 0%, #2d1b69 50%, #1a0a3e 100%)"
              : "linear-gradient(135deg, #6C3CE1 0%, #8B5CF6 50%, #a78bfa 100%)",
          }}
        />
        <GridPattern className="text-white opacity-20" />
        <FloatingOrb size={300} color="#8b5cf6" className="-top-20 -right-20 animate-float" />
        <FloatingOrb size={250} color="#f59e0b" className="-bottom-20 -left-20 animate-float" style={{ animationDelay: "2s" }} />
        <AbstractShape className="absolute top-10 right-10 w-60 h-60 text-white opacity-20" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Skip the line, save your time
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
              Find a Service
            </h1>
            <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto mb-10">
              Discover businesses near you, check real-time queue status, and get
              in line before you arrive.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="max-w-xl mx-auto"
            >
              <div
                className={cn(
                  "relative flex items-center rounded-2xl shadow-xl backdrop-blur-sm border overflow-hidden transition-all duration-300",
                  isDark
                    ? "bg-gray-800/80 border-white/10"
                    : "bg-white/95 border-white/30"
                )}
              >
                <Search
                  className="absolute left-4 w-5 h-5"
                  style={{ color: "var(--text-muted)" }}
                />
                <input
                  type="text"
                  placeholder="Search businesses, services, or locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-transparent outline-none text-sm sm:text-base"
                  style={{ color: "var(--text-primary)" }}
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section
        className="sticky top-16 z-30 border-b transition-colors duration-300"
        style={{
          backgroundColor: "var(--bg-primary)",
          borderColor: "var(--border-color)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3 overflow-x-auto pb-1">
            <button
              onClick={() => setSelectedCategory(null)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 border",
                selectedCategory === null
                  ? "text-white shadow-md"
                  : isDark
                    ? "bg-gray-800 text-gray-300 border-gray-700 hover:bg-gray-700"
                    : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
              )}
              style={
                selectedCategory === null
                  ? { backgroundColor: "var(--color-primary)", borderColor: "var(--color-primary)" }
                  : {}
              }
            >
              <Filter className="w-4 h-4" />
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-200 border",
                  selectedCategory === cat
                    ? "text-white shadow-md"
                    : isDark
                      ? "bg-gray-800 text-gray-300 border-gray-700 hover:bg-gray-700"
                      : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                )}
                style={
                  selectedCategory === cat
                    ? { backgroundColor: "var(--color-primary)", borderColor: "var(--color-primary)" }
                    : {}
                }
              >
                <span className="text-base">{categoryIcons[cat]}</span>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Business Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex items-center justify-between mb-6">
          <p style={{ color: "var(--text-secondary)" }} className="text-sm">
            {filteredBusinesses.length} business{filteredBusinesses.length !== 1 ? "es" : ""} found
          </p>
        </div>

        {filteredBusinesses.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 rounded-2xl flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: "var(--bg-secondary)" }}>
              <Search className="w-12 h-12" style={{ color: "var(--text-muted)" }} />
            </div>
            <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
              No businesses found
            </h3>
            <p style={{ color: "var(--text-muted)" }} className="text-sm max-w-sm mx-auto">
              Try adjusting your search or filters to find what you&apos;re looking for.
            </p>
            <button
              onClick={() => { setSearchQuery(""); setSelectedCategory(null); }}
              className="mt-4 px-5 py-2.5 rounded-xl text-sm font-medium text-white transition-all"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              Clear Filters
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            <AnimatePresence mode="popLayout">
              {filteredBusinesses.map((business, index) => (
                <motion.div
                  key={business.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <div
                    className={cn(
                      "relative rounded-2xl border overflow-hidden transition-all duration-300 group",
                      "hover:shadow-xl hover:-translate-y-1.5 cursor-pointer"
                    )}
                    style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
                  >
                    {/* Illustration Header */}
                    <div
                      className={`relative h-28 bg-gradient-to-br ${categoryBg[business.category]} flex items-center justify-center overflow-hidden`}
                      onClick={() => setSelectedBusiness(business)}
                    >
                      <div className={`absolute inset-0 bg-gradient-to-br ${categoryColors[business.category]} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                      <div className="w-16 h-16 group-hover:scale-110 transition-transform duration-300">
                        <CategoryIllustration category={business.category} />
                      </div>
                      <div className={`absolute -top-3 -right-3 w-12 h-12 rounded-full bg-gradient-to-br ${categoryColors[business.category]} opacity-10`} />
                      <div className={`absolute -bottom-3 -left-3 w-10 h-10 rounded-full bg-gradient-to-br ${categoryColors[business.category]} opacity-10`} />
                      <span
                        className={cn(
                          "absolute top-3 right-3 shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold",
                          business.isOpen
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                            : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                        )}
                      >
                        <span className={cn("w-1.5 h-1.5 rounded-full", business.isOpen ? "bg-emerald-500" : "bg-red-500")} />
                        {business.isOpen ? "Open" : "Closed"}
                      </span>
                    </div>

                    <div className="p-5 pb-3">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex-1 min-w-0">
                          <h3
                            className="font-semibold text-base truncate mb-1 group-hover:text-[var(--color-primary)] transition-colors"
                            style={{ color: "var(--text-primary)" }}
                          >
                            {business.name}
                          </h3>
                          <span
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium text-white"
                            style={{ backgroundColor: "var(--color-primary)", opacity: 0.9 }}
                          >
                            {categoryIcons[business.category]}
                            {business.category}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 mb-3">
                        <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: "var(--text-muted)" }} />
                        <p className="text-xs truncate" style={{ color: "var(--text-muted)" }}>
                          {business.address}, {business.city}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 mb-4">
                        <div className="flex items-center gap-0.5">
                          {getRatingStars(business.rating)}
                        </div>
                        <span className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>
                          {business.rating.toFixed(1)}
                        </span>
                      </div>
                    </div>

                    <div
                      className="px-5 py-3 border-t flex items-center justify-between"
                      style={{ borderColor: "var(--border-color)" }}
                    >
                      <div className="flex items-center gap-1.5">
                        <Users className="w-4 h-4" style={{ color: "var(--color-primary)" }} />
                        <div>
                          <p className="text-xs leading-none" style={{ color: "var(--text-muted)" }}>Queue</p>
                          <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                            {business.queueLength} in line
                          </p>
                        </div>
                      </div>
                      <div className="w-px h-8" style={{ backgroundColor: "var(--border-color)" }} />
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" style={{ color: "var(--color-accent)" }} />
                        <div>
                          <p className="text-xs leading-none" style={{ color: "var(--text-muted)" }}>Wait</p>
                          <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
                            {business.estimatedWait} min
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedBusiness(business);
                        }}
                        className="ml-2 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-all duration-200 hover:scale-105 active:scale-95"
                        style={{ backgroundColor: "var(--color-primary)" }}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>

      {/* Business Detail Modal */}
      <AnimatePresence>
        {selectedBusiness && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedBusiness(null)}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-3xl border shadow-2xl"
              style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className={`relative h-36 bg-gradient-to-br ${categoryBg[selectedBusiness.category]} flex items-center justify-center overflow-hidden rounded-t-3xl`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${categoryColors[selectedBusiness.category]} opacity-20`} />
                <div className="w-20 h-20 relative z-10">
                  <CategoryIllustration category={selectedBusiness.category} />
                </div>
                <span
                  className={cn(
                    "absolute top-4 right-4 shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold",
                    selectedBusiness.isOpen
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                      : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                  )}
                >
                  <span className={cn("w-1.5 h-1.5 rounded-full", selectedBusiness.isOpen ? "bg-emerald-500" : "bg-red-500")} />
                  {selectedBusiness.isOpen ? "Open Now" : "Closed"}
                </span>
                <button
                  onClick={() => setSelectedBusiness(null)}
                  className="absolute top-4 left-4 w-8 h-8 rounded-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm flex items-center justify-center hover:bg-white dark:hover:bg-gray-900 transition-colors"
                >
                  <X className="w-4 h-4" style={{ color: "var(--text-primary)" }} />
                </button>
              </div>

              <div className="p-6">
                {/* Business Info */}
                <div className="mb-5">
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
                      {selectedBusiness.name}
                    </h2>
                    <span
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium text-white"
                      style={{ backgroundColor: "var(--color-primary)", opacity: 0.9 }}
                    >
                      {categoryIcons[selectedBusiness.category]}
                      {selectedBusiness.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <MapPin className="w-3.5 h-3.5" style={{ color: "var(--text-muted)" }} />
                    <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                      {selectedBusiness.address}, {selectedBusiness.city}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-0.5">
                      {getRatingStars(selectedBusiness.rating)}
                    </div>
                    <span className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
                      {selectedBusiness.rating.toFixed(1)}
                    </span>
                  </div>
                </div>

                {/* Queue Status */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="rounded-xl p-3" style={{ backgroundColor: "var(--bg-secondary)" }}>
                    <div className="flex items-center gap-2 mb-1">
                      <Users className="w-4 h-4" style={{ color: "var(--color-primary)" }} />
                      <span className="text-xs" style={{ color: "var(--text-muted)" }}>In Queue</span>
                    </div>
                    <p className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
                      {selectedBusiness.queueLength}
                    </p>
                  </div>
                  <div className="rounded-xl p-3" style={{ backgroundColor: "var(--bg-secondary)" }}>
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="w-4 h-4" style={{ color: "var(--color-accent)" }} />
                      <span className="text-xs" style={{ color: "var(--text-muted)" }}>Est. Wait</span>
                    </div>
                    <p className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>
                      {selectedBusiness.estimatedWait} min
                    </p>
                  </div>
                </div>

                {/* Services */}
                <div className="mb-6">
                  <h3 className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-muted)" }}>
                    Services
                  </h3>
                  <div className="space-y-2">
                    {selectedBusiness.services.map((service) => (
                      <div
                        key={service.id}
                        className="flex items-center justify-between p-3 rounded-xl border transition-all duration-200 hover:shadow-sm"
                        style={{ borderColor: "var(--border-color)", backgroundColor: "var(--bg-secondary)" }}
                      >
                        <div>
                          <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                            {service.name}
                          </p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs font-semibold" style={{ color: "var(--color-primary)" }}>
                              {service.price}
                            </span>
                            <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                              · {service.duration}
                            </span>
                          </div>
                        </div>
                        <Link
                          href={`/queue?business=${selectedBusiness.id}&service=${service.id}`}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-all duration-200 hover:scale-105 active:scale-95"
                          style={{ backgroundColor: "var(--color-primary)" }}
                          onClick={() => setSelectedBusiness(null)}
                        >
                          <Ticket className="w-3.5 h-3.5" />
                          Get Token
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Action */}
                <Link
                  href={`/queue?business=${selectedBusiness.id}`}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl font-semibold text-white transition-all duration-300 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
                  style={{ backgroundImage: "var(--gradient-primary)" }}
                  onClick={() => setSelectedBusiness(null)}
                >
                  <Ticket className="w-5 h-5" />
                  Get Token
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
