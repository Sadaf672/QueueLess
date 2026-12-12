"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px] opacity-10"
        style={{ background: "radial-gradient(circle, #8b5cf6, transparent)" }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full blur-[100px] opacity-10"
        style={{ background: "radial-gradient(circle, #6366f1, transparent)" }}
      />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="text-center relative max-w-lg"
      >
        {/* Decorative SVG illustration */}
        <motion.div variants={fadeUp} className="mb-8 flex justify-center">
          <svg
            width="240"
            height="200"
            viewBox="0 0 240 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full max-w-[240px]"
          >
            {/* Circle background */}
            <circle
              cx="120"
              cy="100"
              r="80"
              stroke="var(--border-color)"
              strokeWidth="2"
              fill="var(--bg-card)"
              opacity="0.5"
            />
            <circle
              cx="120"
              cy="100"
              r="60"
              stroke="var(--color-primary)"
              strokeWidth="1.5"
              fill="none"
              opacity="0.2"
            />

            {/* Floating shapes */}
            <rect
              x="30"
              y="40"
              width="24"
              height="24"
              rx="6"
              fill="var(--color-primary)"
              opacity="0.15"
              transform="rotate(15 42 52)"
            />
            <circle cx="190" cy="60" r="12" fill="var(--color-primary)" opacity="0.12" />
            <circle cx="180" cy="160" r="8" fill="var(--color-accent)" opacity="0.2" />
            <rect
              x="40"
              y="140"
              width="18"
              height="18"
              rx="4"
              fill="var(--color-accent)"
              opacity="0.15"
              transform="rotate(-10 49 149)"
            />

            {/* 404 text */}
            <text
              x="120"
              y="110"
              textAnchor="middle"
              fill="var(--text-primary)"
              fontSize="64"
              fontWeight="bold"
              fontFamily="var(--font-sans), system-ui, sans-serif"
              opacity="0.9"
            >
              404
            </text>

            {/* Small decorative dots */}
            <circle cx="80" cy="170" r="3" fill="var(--color-primary)" opacity="0.3" />
            <circle cx="160" cy="30" r="3" fill="var(--color-accent)" opacity="0.3" />
          </svg>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="text-2xl sm:text-3xl font-bold mb-3"
          style={{ color: "var(--text-primary)" }}
        >
          Page Not Found
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="text-base sm:text-lg mb-8 leading-relaxed max-w-sm mx-auto"
          style={{ color: "var(--text-secondary)" }}
        >
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-white font-semibold transition-all duration-300 hover:-translate-y-0.5 text-sm"
            style={{
              background: "var(--gradient-primary)",
              boxShadow: "0 8px 24px rgba(108, 60, 225, 0.3)",
            }}
          >
            <Home className="w-4 h-4" />
            Go Home
          </Link>
          <button
            onClick={() => router.back()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold transition-all duration-300 text-sm cursor-pointer"
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              color: "var(--text-secondary)",
            }}
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
