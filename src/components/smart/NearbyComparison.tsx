"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { findFasterOptions } from "@/lib/nearby-data";
import {
  MapPin,
  Clock,
  Users,
  Star,
  ArrowRight,
  Sparkles,
  CheckCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NearbyComparisonProps {
  currentWait: number;
  currentBusinessId: string;
  onSelectBusiness: (
    businessId: string,
    businessName: string,
    service: string
  ) => void;
}

const waitColor = (wait: number) => {
  if (wait <= 10) return "text-emerald-400";
  if (wait <= 20) return "text-yellow-400";
  if (wait <= 35) return "text-orange-400";
  return "text-red-400";
};

const waitBg = (wait: number) => {
  if (wait <= 10) return "bg-emerald-500/15 border-emerald-500/30";
  if (wait <= 20) return "bg-yellow-500/15 border-yellow-500/30";
  if (wait <= 35) return "bg-orange-500/15 border-orange-500/30";
  return "bg-red-500/15 border-red-500/30";
};

export default function NearbyComparison({
  currentWait,
  currentBusinessId,
  onSelectBusiness,
}: NearbyComparisonProps) {
  const fasterOptions = useMemo(
    () => findFasterOptions(currentWait, currentBusinessId),
    [currentWait, currentBusinessId]
  );
  const bestOption = fasterOptions.length > 0 ? fasterOptions[0] : null;

  const savedMinutes = bestOption
    ? Math.max(0, currentWait - bestOption.estimatedWait)
    : 0;

  return (
    <div className="w-full space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/20 border border-violet-500/30">
          <Sparkles className="h-4 w-4 text-violet-400" />
        </div>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          Find a Faster Option
        </h2>
      </div>

      <AnimatePresence mode="wait">
        {fasterOptions.length === 0 ? (
          <motion.div
            key="fastest"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-center gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-4 backdrop-blur-sm"
          >
            <CheckCircle className="h-5 w-5 shrink-0 text-emerald-400" />
            <p className="text-sm font-medium text-emerald-300">
              You&apos;re already at the fastest option!
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="options"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            {/* Recommendation Banner */}
            {bestOption && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden rounded-2xl border border-violet-500/30 bg-gradient-to-r from-violet-500/15 via-purple-500/10 to-indigo-500/15 px-5 py-4 backdrop-blur-sm"
              >
                <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-violet-500/10 blur-2xl" />
                <p className="relative text-sm text-muted-foreground">
                  You can save approximately{" "}
                  <span className="font-semibold text-violet-400">
                    {savedMinutes} min
                  </span>{" "}
                  by choosing{" "}
                  <span className="font-semibold text-foreground">
                    {bestOption.name}
                  </span>
                  .
                </p>
              </motion.div>
            )}

            {/* Business Cards */}
            <div className="space-y-3">
              {fasterOptions.map((biz, index) => (
                <motion.div
                  key={biz.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.3 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-sm transition-all duration-200 hover:border-white/20 hover:bg-white/[0.07] hover:shadow-lg"
                >
                  {/* Subtle glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500/[0.03] to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                  <div className="relative p-4">
                    {/* Top row: Name + badges */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-base font-semibold text-foreground">
                          {biz.name}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.06] px-2 py-0.5 font-medium">
                            {biz.category}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {biz.distance} km away
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            {biz.rating}
                          </span>
                          <span
                            className={cn(
                              "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
                              biz.isOpen
                                ? "border border-emerald-500/30 bg-emerald-500/15 text-emerald-400"
                                : "border border-red-500/30 bg-red-500/15 text-red-400"
                            )}
                          >
                            {biz.isOpen ? "Open" : "Closed"}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <div
                          className={cn(
                            "inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold",
                            waitBg(biz.estimatedWait),
                            waitColor(biz.estimatedWait)
                          )}
                        >
                          <Clock className="h-3 w-3" />
                          {biz.estimatedWait} min
                        </div>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Users className="h-3 w-3" />
                          {biz.queueLength} in queue
                        </span>
                      </div>
                    </div>

                    {/* Bottom row: action */}
                    <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-3">
                      <p className="text-xs text-muted-foreground">
                        Est. wait{" "}
                        <span className={cn("font-semibold", waitColor(biz.estimatedWait))}>
                          {biz.estimatedWait} min
                        </span>{" "}
                        <span className="text-muted-foreground/60">
                          ({currentWait - biz.estimatedWait > 0 ? `-${currentWait - biz.estimatedWait} min` : "faster"})
                        </span>
                      </p>
                      <button
                        onClick={() =>
                          onSelectBusiness(biz.id, biz.name, biz.category)
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm shadow-violet-500/25 transition-all hover:bg-violet-500 hover:shadow-md hover:shadow-violet-500/30 active:scale-[0.97]"
                      >
                        Switch Queue
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
