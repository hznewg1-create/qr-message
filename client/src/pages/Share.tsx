import { useRoute, Link } from "wouter";
import QRCode from "react-qr-code";
import { useMessage } from "@/hooks/use-messages";
import { ThemeWrapper } from "@/components/ThemeWrapper";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Copy, ExternalLink, Check, Share2, Eye } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Share() {
  const [match, params] = useRoute("/share/:publicId");
  const publicId = params?.publicId || "";
  const { data: message, isLoading, error } = useMessage(publicId);
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground font-medium animate-pulse">Generating your unique code...</p>
        </div>
      </div>
    );
  }

  if (error || !message) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="max-w-md p-8 bg-white rounded-2xl shadow-xl text-center">
          <h2 className="text-2xl font-bold text-destructive mb-2">Message Not Found</h2>
          <p className="text-slate-500 mb-6">We couldn't find the message you're looking for.</p>
          <Link href="/" className="inline-flex items-center justify-center h-10 px-6 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
            Create a New Message
          </Link>
        </div>
      </div>
    );
  }

  const shareUrl = `${window.location.origin}/view/${publicId}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    toast({
      title: "Link Copied!",
      description: "Share this link with your special someone.",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareNative = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `A message for ${message.recipientName}`,
          text: "I made something special for you!",
          url: shareUrl,
        });
      } catch (err) {
        console.log("Share canceled");
      }
    } else {
      handleCopy();
    }
  };

  return (
    <ThemeWrapper type={message.type} animate={false}>
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 0.6 }}
          className="w-full max-w-md bg-white/95 backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden border border-white/20"
        >
          <div className="bg-slate-50 border-b border-slate-100 p-6 text-center">
            <h1 className="text-2xl font-display font-bold text-slate-900">
              It's Ready! 🎉
            </h1>
            <p className="text-slate-500 mt-1">
              Your {message.type} message for <span className="font-semibold text-primary">{message.recipientName}</span>
            </p>
          </div>

          <div className="p-8 flex flex-col items-center gap-8">
            <motion.div 
              className="p-4 bg-white rounded-2xl shadow-inner border border-slate-100"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <QRCode 
                value={shareUrl} 
                size={200}
                style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                viewBox={`0 0 256 256`}
                className="rounded-lg"
              />
            </motion.div>

            <div className="space-y-4 w-full">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-3">
                <div className="flex-1 truncate text-sm text-slate-500 font-mono">
                  {shareUrl}
                </div>
                <Button 
                  size="icon" 
                  variant="ghost" 
                  onClick={handleCopy}
                  className="shrink-0 text-slate-600 hover:text-primary hover:bg-white"
                >
                  {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button 
                  variant="outline" 
                  className="w-full h-12 rounded-xl border-slate-200 hover:bg-slate-50 text-slate-700"
                  onClick={handleShareNative}
                >
                  <Share2 className="w-4 h-4 mr-2" /> Share
                </Button>
                
                <Link href={`/view/${publicId}`} className="w-full">
                  <Button 
                    className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20"
                  >
                    <Eye className="w-4 h-4 mr-2" /> Preview
                  </Button>
                </Link>
              </div>
              
              <Link href="/" className="block text-center mt-6 text-sm text-slate-400 hover:text-slate-600 transition-colors">
                Create another message
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </ThemeWrapper>
  );
}
