"use client";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import Link from "next/link";
import { useState, useRef } from "react";
import confetti from "canvas-confetti";
import NumberFlow from "@number-flow/react";

export interface PricingPlan {
  name: string;
  price: string;
  yearlyPrice: string;
  period: string;
  features: string[];
  description: string;
  buttonText: string;
  href: string;
  isPopular: boolean;
}

interface PricingProps {
  plans: PricingPlan[];
  title?: string;
  description?: string;
}

export function Pricing({
  plans,
}: PricingProps) {
  const [isMonthly, setIsMonthly] = useState(true);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const switchRef = useRef<HTMLButtonElement>(null);

  const handleToggle = (checked: boolean) => {
    setIsMonthly(!checked);
    if (checked && switchRef.current) {
      const rect = switchRef.current.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      confetti({
        particleCount: 50,
        spread: 60,
        origin: {
          x: x / window.innerWidth,
          y: y / window.innerHeight,
        },
        colors: [
          "#d946ef", // fuchsia-500
          "#ec4899", // pink-500
          "#3b82f6", // blue-500
        ],
        ticks: 200,
        gravity: 1.2,
        decay: 0.94,
        startVelocity: 30,
        shapes: ["circle"],
      });
    }
  };

  return (
    <div className="w-full">
      <div className="flex justify-center mb-10">
        <label className="relative inline-flex items-center cursor-pointer">
          <Label>
            <Switch
              ref={switchRef}
              checked={!isMonthly}
              onCheckedChange={handleToggle}
              className="relative"
            />
          </Label>
        </label>
        <span className="ml-2 font-semibold">
          Annual billing <span className="text-pink-500">(Save 20%)</span>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 sm:2 gap-4">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            initial={{ y: 50, opacity: 1 }}
            whileInView={
              isDesktop
                ? {
                    y: plan.isPopular ? -20 : 0,
                    opacity: 1,
                  }
                : {}
            }
            viewport={{ once: true }}
            transition={{
              duration: 1.6,
              type: "spring",
              stiffness: 100,
              damping: 30,
              delay: index * 0.15,
              opacity: { duration: 0.5 },
            }}
            className={cn(
              `rounded-3xl border border-white/20 p-8 glass-panel-light text-center lg:flex lg:flex-col lg:justify-center relative shadow-xl backdrop-blur-xl`,
              plan.isPopular ? "ring-2 ring-pink-500 shadow-[0_0_30px_rgba(236,72,153,0.3)] z-10" : "z-0",
              "flex flex-col",
              !plan.isPopular && "mt-5"
            )}
          >
            {plan.isPopular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-fuchsia-500 to-pink-500 py-1.5 px-6 rounded-full flex items-center shadow-lg">
                <Star className="text-white h-4 w-4 fill-current" />
                <span className="text-white ml-2 font-outfit text-sm font-bold tracking-wide">
                  Suggested
                </span>
              </div>
            )}
            <div className="flex-1 flex flex-col">
              <h3 className="font-outfit text-3xl font-bold text-gray-900 mb-2 mt-4">
                {plan.name}
              </h3>
              
              <div className="w-full bg-white/50 rounded-full py-2 mb-6 mt-4 text-center shadow-sm">
                 <span className="text-xs font-bold uppercase tracking-widest text-[#0ea5e9]">
                   {plan.period === "per month" ? "Ongoing" : "Project-Based"}
                 </span>
              </div>

              <div className="mt-2 flex items-center justify-center gap-x-2">
                <span className="text-5xl font-bold tracking-tight text-gray-900">
                  <NumberFlow
                    value={
                      isMonthly ? Number(plan.price) : Number(plan.yearlyPrice)
                    }
                    format={{
                      style: "currency",
                      currency: "USD",
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 0,
                    }}
                    transformTiming={{
                      duration: 500,
                      easing: "ease-out",
                    }}
                    willChange
                    className="font-variant-numeric: tabular-nums"
                  />
                </span>
                {plan.period !== "Next 3 months" && (
                  <span className="text-sm font-semibold leading-6 tracking-wide text-gray-500">
                    / {plan.period}
                  </span>
                )}
              </div>

              <p className="text-xs leading-5 text-gray-500 mb-6">
                {isMonthly ? "billed monthly" : "billed annually"}
              </p>

              <ul className="mt-2 gap-4 flex flex-col flex-grow text-left">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-900 text-sm">
                    <Check className="h-5 w-5 text-emerald-500 font-bold flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <hr className="w-full my-8 border-gray-200" />

              <Link
                href={plan.href}
                className={cn(
                  "w-full py-3 rounded-xl font-semibold text-center transition-all",
                  plan.isPopular
                    ? "text-white bg-gradient-to-r from-fuchsia-500 to-pink-500 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                    : "text-white bg-gray-900 hover:bg-gray-800 shadow-md"
                )}
              >
                {plan.buttonText}
              </Link>
              <p className="mt-4 text-xs leading-5 text-gray-500">
                {plan.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
