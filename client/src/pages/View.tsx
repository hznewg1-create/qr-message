import { useRoute } from "wouter";
import { useMessage } from "@/hooks/use-messages";
import { ThemeWrapper } from "@/components/ThemeWrapper";
import { motion } from "framer-motion";
import { MessageType } from "@shared/schema";
import { Heart, Star, PartyPopper, Zap } from "lucide-react";

export default function View() {
  const [match, params] = useRoute("/view/:publicId");
  const publicId = params?.publicId || "";
  const { data: message, isLoading, error } = useMessage(publicId);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !message) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white p-4 text-center">
        <div>
          <h1 className="text-4xl font-bold mb-4">Broken Link 💔</h1>
          <p className="text-white/60">This message seems to have gotten lost in the digital void.</p>
        </div>
      </div>
    );
  }

  const getTypeIcon = (type: MessageType) => {
    switch (type) {
      case 'birthday': return <PartyPopper className="w-12 h-12 text-yellow-300" />;
      case 'love': return <Heart className="w-12 h-12 text-pink-300 fill-pink-300" />;
      case 'crush': return <Zap className="w-12 h-12 text-purple-300 fill-purple-300" />;
      case 'appreciation': return <Star className="w-12 h-12 text-amber-300 fill-amber-300" />;
    }
  };

  const getHeadline = (type: MessageType, name: string) => {
    switch (type) {
      case 'birthday': return `Happy Birthday, ${name}!`;
      case 'love': return `For My Love, ${name}`;
      case 'crush': return `Hey ${name}...`;
      case 'appreciation': return `Thank You, ${name}`;
    }
  };

  return (
    <ThemeWrapper type={message.type} animate={true}>
      <div className="min-h-screen flex flex-col items-center justify-center p-6 md:p-12 relative z-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ 
            type: "spring", 
            stiffness: 100, 
            damping: 20,
            delay: 0.2
          }}
          className="w-full max-w-lg"
        >
          <div className="glass-panel-dark rounded-3xl p-8 md:p-12 text-center shadow-2xl backdrop-blur-xl border border-white/20">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="inline-flex items-center justify-center p-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8 shadow-inner"
            >
              {getTypeIcon(message.type)}
            </motion.div>

            <motion.h1 
              className="font-display font-bold text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight text-white drop-shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              {getHeadline(message.type, message.recipientName)}
            </motion.h1>

            <motion.div
              className="bg-white/90 text-slate-900 p-6 md:p-8 rounded-2xl shadow-xl transform rotate-1"
              initial={{ opacity: 0, rotate: -5, y: 50 }}
              animate={{ opacity: 1, rotate: 1, y: 0 }}
              transition={{ delay: 1, type: "spring" }}
            >
              <p className="font-hand text-2xl md:text-3xl leading-relaxed whitespace-pre-wrap">
                "{message.content}"
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5, duration: 1 }}
              className="mt-12 text-white/40 text-sm font-medium tracking-widest uppercase"
            >
              Made with SayItWithQR
            </motion.div>
          </div>
        </motion.div>
      </div>
    </ThemeWrapper>
  );
}
