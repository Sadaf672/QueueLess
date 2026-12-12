"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { LayoutDashboard } from "lucide-react";

export default function DashboardNotFound() {
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-sm"
      >
        <div
          className="w-16 h-16 mx-auto mb-5 rounded-2xl flex items-center justify-center"
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-color)",
          }}
        >
          <LayoutDashboard
            className="w-8 h-8"
            style={{ color: "var(--text-muted)" }}
          />
        </div>

        <h1
          className="text-xl font-bold mb-2"
          style={{ color: "var(--text-primary)" }}
        >
          Page Not Found
        </h1>

        <p
          className="text-sm mb-6"
          style={{ color: "var(--text-secondary)" }}
        >
          The dashboard page you&apos;re looking for doesn&apos;t exist.
        </p>

        <Link
          href="/dashboard"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-xl text-white font-semibold transition-all duration-300 hover:-translate-y-0.5 text-sm"
          style={{
            background: "var(--gradient-primary)",
            boxShadow: "0 8px 24px rgba(108, 60, 225, 0.3)",
          }}
        >
          <LayoutDashboard className="w-4 h-4" />
          Back to Dashboard
        </Link>
      </motion.div>
    </div>
  );
}
