"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { AlertTriangle, Home, RefreshCw, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 relative overflow-hidden">
      <div
        className="absolute top-1/3 left-1/3 w-80 h-80 rounded-full blur-[120px] opacity-10"
        style={{ background: "radial-gradient(circle, #ef4444, transparent)" }}
      />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="text-center relative max-w-lg"
      >
        {/* Error icon */}
        <motion.div variants={fadeUp} className="mb-6 flex justify-center">
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center"
            style={{
              background: "rgba(239, 68, 68, 0.1)",
              border: "1px solid rgba(239, 68, 68, 0.2)",
            }}
          >
            <AlertTriangle
              className="w-10 h-10"
              style={{ color: "var(--color-danger)" }}
            />
          </div>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="text-2xl sm:text-3xl font-bold mb-3"
          style={{ color: "var(--text-primary)" }}
        >
          Something went wrong
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="text-base sm:text-lg mb-6 leading-relaxed max-w-sm mx-auto"
          style={{ color: "var(--text-secondary)" }}
        >
          An unexpected error occurred. Please try again or go back to the home page.
        </motion.p>

        {/* Collapsible error details */}
        {error?.message && (
          <motion.div variants={fadeUp} className="mb-6 w-full max-w-md mx-auto">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className={cn(
                "w-full inline-flex items-center justify-between gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer",
              )}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
                color: "var(--text-secondary)",
              }}
            >
              <span>Error Details</span>
              {showDetails ? (
                <ChevronUp className="w-4 h-4 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 shrink-0" />
              )}
            </button>

            {showDetails && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-2 rounded-xl overflow-hidden"
                style={{
                  background: "var(--bg-secondary)",
                  border: "1px solid var(--border-color)",
                }}
              >
                <pre className="p-4 text-xs text-left overflow-x-auto whitespace-pre-wrap break-words max-h-48 overflow-y-auto" style={{ color: "var(--text-muted)" }}>
                  {error.message}
                  {error.digest && `\n\nDigest: ${error.digest}`}
                </pre>
              </motion.div>
            )}
          </motion.div>
        )}

        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <button
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-white font-semibold transition-all duration-300 hover:-translate-y-0.5 text-sm cursor-pointer"
            style={{
              background: "var(--gradient-primary)",
              boxShadow: "0 8px 24px rgba(108, 60, 225, 0.3)",
            }}
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold transition-all duration-300 text-sm"
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              color: "var(--text-secondary)",
            }}
          >
            <Home className="w-4 h-4" />
            Go Home
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
