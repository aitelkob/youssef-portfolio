"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface MetricProps {
  value: string;
  label: string;
  description?: string;
  className?: string;
  delay?: number;
}

export function Metric({ value, label, description, className, delay = 0 }: MetricProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  // Extract numeric value for animation
  const numericValue = parseFloat(value.replace(/[^\d.-]/g, ""));
  const isNumeric = !isNaN(numericValue);

  useEffect(() => {
    if (isInView && isNumeric) {
      const duration = 2000; // 2 seconds
      const steps = 60;
      const increment = numericValue / steps;
      const stepDuration = duration / steps;

      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
          setCount(numericValue);
          clearInterval(timer);
        } else {
          setCount(current);
        }
      }, stepDuration);

      return () => clearInterval(timer);
    } else if (isInView && !isNumeric) {
      setCount(1); // For non-numeric values, just show them
    }
  }, [isInView, numericValue, isNumeric]);

  const displayValue = isNumeric 
    ? `${Math.round(count)}${value.replace(/[\d.-]/g, "")}` 
    : value;

  return (
    <motion.div
      ref={ref}
      className={cn("text-center", className)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      <motion.div
        className="text-3xl sm:text-4xl font-bold text-primary mb-2"
        initial={{ scale: 0.5 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: delay + 0.2 }}
      >
        {displayValue}
      </motion.div>
      <div className="text-sm font-medium text-foreground mb-1">{label}</div>
      {description && (
        <div className="text-xs text-muted-foreground">{description}</div>
      )}
    </motion.div>
  );
}
