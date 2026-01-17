import { motion } from "framer-motion";
import { MessageType } from "@shared/schema";
import { Heart, Cake, Sparkles, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface TypeCardProps {
  type: MessageType;
  selected: boolean;
  onClick: () => void;
}

export function TypeCard({ type, selected, onClick }: TypeCardProps) {
  const config = {
    birthday: {
      label: "Birthday",
      icon: Cake,
      color: "text-blue-500",
      bg: "bg-blue-50",
      border: "border-blue-200",
      selectedRing: "ring-blue-500"
    },
    love: {
      label: "Love",
      icon: Heart,
      color: "text-rose-500",
      bg: "bg-rose-50",
      border: "border-rose-200",
      selectedRing: "ring-rose-500"
    },
    crush: {
      label: "Crush",
      icon: Zap,
      color: "text-purple-500",
      bg: "bg-purple-50",
      border: "border-purple-200",
      selectedRing: "ring-purple-500"
    },
    appreciation: {
      label: "Appreciation",
      icon: Sparkles,
      color: "text-amber-500",
      bg: "bg-amber-50",
      border: "border-amber-200",
      selectedRing: "ring-amber-500"
    }
  };

  const { label, icon: Icon, color, bg, border, selectedRing } = config[type];

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "relative flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all duration-300 w-full aspect-square",
        bg,
        selected ? `${selectedRing} ring-4 border-transparent` : `${border} hover:border-transparent hover:shadow-lg`
      )}
    >
      <div className={cn("p-4 rounded-full bg-white shadow-sm mb-3", color)}>
        <Icon size={32} fill={type === 'love' ? "currentColor" : "none"} strokeWidth={2.5} />
      </div>
      <span className={cn("font-display font-bold text-lg", color.replace('text-', 'text-'))}>
        {label}
      </span>
      {selected && (
        <motion.div
          layoutId="checkmark"
          className="absolute top-3 right-3 bg-green-500 text-white rounded-full p-1"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </motion.div>
      )}
    </motion.button>
  );
}
