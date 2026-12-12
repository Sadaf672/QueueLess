"use client";

import { useEffect, useRef } from "react";
import { useNotifications } from "@/context/NotificationContext";
import { Bell, AlertCircle, CheckCircle, Clock } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface QueueAlertsProps {
  peopleAhead: number;
  estimatedWait: number;
  status: "waiting" | "serving" | "completed";
  tokenNumber: string;
}

interface PreviousState {
  peopleAhead: number;
  status: string;
}

export default function QueueAlerts({
  peopleAhead,
  estimatedWait,
  status,
  tokenNumber,
}: QueueAlertsProps) {
  const { addNotification } = useNotifications();
  const prevRef = useRef<PreviousState>({
    peopleAhead,
    status,
  });

  useEffect(() => {
    const prev = prevRef.current;

    if (status === "serving" && prev.status !== "serving") {
      addNotification({
        title: "Your Turn!",
        message: `It's your turn! Please proceed to the counter immediately. Token: ${tokenNumber}`,
        type: "token",
      });
    } else if (peopleAhead <= 1 && prev.peopleAhead > 1) {
      addNotification({
        title: "You're Next!",
        message: "You're next! Please proceed to the counter.",
        type: "queue",
      });
    } else if (peopleAhead === 2 && prev.peopleAhead > 2) {
      addNotification({
        title: "Almost There!",
        message: "Only 2 people ahead! Get ready.",
        type: "queue",
      });
    } else if (peopleAhead === 3 && prev.peopleAhead > 3) {
      addNotification({
        title: "Turn Approaching",
        message: `Your turn is approaching. Approximately ${estimatedWait} minutes remaining.`,
        type: "queue",
      });
    } else if (
      peopleAhead < prev.peopleAhead &&
      peopleAhead >= 4 &&
      prev.peopleAhead >= 5
    ) {
      addNotification({
        title: "Queue Update",
        message: `You have ${peopleAhead} people ahead of you.`,
        type: "queue",
      });
    }

    prevRef.current = { peopleAhead, status };
  }, [peopleAhead, status, estimatedWait, tokenNumber, addNotification]);

  const getBannerConfig = () => {
    if (status === "serving") {
      return {
        icon: CheckCircle,
        label: "It's your turn! Please proceed.",
        style:
          "bg-[var(--color-success)]/10 border-[var(--color-success)]/30 text-[var(--color-success)]",
        iconStyle: "text-[var(--color-success)]",
      };
    }
    if (peopleAhead <= 2) {
      return {
        icon: AlertCircle,
        label: "Your turn is approaching",
        style:
          "bg-[var(--color-warning)]/10 border-[var(--color-warning)]/30 text-[var(--color-warning)]",
        iconStyle: "text-[var(--color-warning)]",
      };
    }
    return {
      icon: Clock,
      label: `Position: ${peopleAhead} ahead of you · ~${estimatedWait} min`,
      style:
        "bg-[var(--color-primary)]/5 border-[var(--color-primary)]/20 text-[var(--text-secondary)]",
      iconStyle: "text-[var(--color-primary)]",
    };
  };

  const banner = getBannerConfig();
  const BannerIcon = banner.icon;

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${status}-${peopleAhead}`}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-300",
            banner.style
          )}
        >
          <div
            className={cn(
              "flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center",
              status === "serving"
                ? "bg-[var(--color-success)]/15"
                : peopleAhead <= 2
                  ? "bg-[var(--color-warning)]/15"
                  : "bg-[var(--color-primary)]/10"
            )}
          >
            <BannerIcon className={cn("w-4 h-4", banner.iconStyle)} />
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{banner.label}</p>
            {status !== "serving" && (
              <p className="text-xs opacity-70 mt-0.5">
                Token {tokenNumber}
              </p>
            )}
          </div>

          <Bell className="w-4 h-4 opacity-40 flex-shrink-0" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
