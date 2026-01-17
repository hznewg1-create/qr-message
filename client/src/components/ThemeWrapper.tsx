import { ReactNode, useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart, Star, PartyPopper, Sparkles } from "lucide-react";
import { MessageType } from "@shared/schema";

interface ThemeWrapperProps {
  type: MessageType;
  children: ReactNode;
  animate?: boolean;
}

export function ThemeWrapper({ type, children, animate = true }: ThemeWrapperProps) {
  // Effects based on type
  useEffect(() => {
    if (!animate) return;

    if (type === "birthday") {
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 2,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#ff0000', '#00ff00', '#0000ff']
        });
        confetti({
          particleCount: 2,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#ff0000', '#00ff00', '#0000ff']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [type, animate]);

  const getBackgroundClass = () => {
    switch (type) {
      case "birthday": return "bg-gradient-to-br from-[hsl(var(--theme-birthday-from))] to-[hsl(var(--theme-birthday-to))]";
      case "love": return "bg-gradient-to-br from-[hsl(var(--theme-love-from))] to-[hsl(var(--theme-love-to))]";
      case "crush": return "bg-gradient-to-br from-[hsl(var(--theme-crush-from))] to-[hsl(var(--theme-crush-to))]";
      case "appreciation": return "bg-gradient-to-br from-[hsl(var(--theme-appreciation-from))] to-[hsl(var(--theme-appreciation-to))]";
      default: return "bg-background";
    }
  };

  const getFloatingIcons = () => {
    if (!animate) return null;
    
    // Generate some floating background elements
    const elements = Array.from({ length: 15 });
    
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {elements.map((_, i) => {
          const Icon = type === 'love' ? Heart : type === 'appreciation' ? Star : type === 'birthday' ? PartyPopper : Sparkles;
          const size = Math.random() * 30 + 10;
          const duration = Math.random() * 10 + 10;
          const delay = Math.random() * 5;
          const left = Math.random() * 100;
          
          return (
            <motion.div
              key={i}
              className="absolute text-white/20"
              initial={{ y: "110vh", x: `${left}vw`, rotate: 0 }}
              animate={{ y: "-10vh", rotate: 360 }}
              transition={{ 
                duration: duration, 
                repeat: Infinity, 
                delay: delay,
                ease: "linear"
              }}
              style={{ width: size, height: size }}
            >
              <Icon size={size} fill="currentColor" />
            </motion.div>
          );
        })}
      </div>
    );
  };

  return (
    <div className={`min-h-screen w-full relative flex flex-col ${getBackgroundClass()} overflow-hidden transition-colors duration-700`}>
      {getFloatingIcons()}
      <div className="relative z-10 flex-1 flex flex-col">
        {children}
      </div>
    </div>
  );
}
