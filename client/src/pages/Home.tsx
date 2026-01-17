import { useState } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { insertMessageSchema, MESSAGE_TYPES, type InsertMessage } from "@shared/schema";
import { useCreateMessage } from "@/hooks/use-messages";
import { TypeCard } from "@/components/TypeCard";
import { ThemeWrapper } from "@/components/ThemeWrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Loader2, ArrowRight, ArrowLeft } from "lucide-react";

export default function Home() {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedType, setSelectedType] = useState<InsertMessage["type"] | null>(null);
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const createMessage = useCreateMessage();

  const form = useForm<InsertMessage>({
    resolver: zodResolver(insertMessageSchema),
    defaultValues: {
      recipientName: "",
      content: "",
      type: "birthday", // default fallback
    },
  });

  const handleNext = () => {
    if (selectedType) {
      form.setValue("type", selectedType);
      setStep(2);
    } else {
      toast({
        title: "Select a type",
        description: "Please choose a message style to continue.",
        variant: "destructive",
      });
    }
  };

  const onSubmit = (data: InsertMessage) => {
    createMessage.mutate(data, {
      onSuccess: (response) => {
        setLocation(`/share/${response.publicId}`);
      },
      onError: (error) => {
        toast({
          title: "Error creating message",
          description: error.message,
          variant: "destructive",
        });
      },
    });
  };

  return (
    <ThemeWrapper type={selectedType || "birthday"} animate={false}>
      <div className="min-h-screen flex items-center justify-center p-4 md:p-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-2xl bg-white/95 backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden border border-white/20"
        >
          {/* Header */}
          <div className="bg-slate-50 border-b border-slate-100 p-6 text-center">
            <h1 className="text-3xl font-display font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              SayItWithQR
            </h1>
            <p className="text-muted-foreground mt-2">
              Create a stunning digital message card
            </p>
          </div>

          <div className="p-6 md:p-8">
            <AnimatePresence mode="wait">
              {step === 1 ? (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                  <div className="text-center space-y-2">
                    <h2 className="text-2xl font-semibold">What's the occasion?</h2>
                    <p className="text-slate-500">Choose a theme for your message</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {MESSAGE_TYPES.map((type) => (
                      <TypeCard
                        key={type}
                        type={type}
                        selected={selectedType === type}
                        onClick={() => setSelectedType(type)}
                      />
                    ))}
                  </div>

                  <div className="flex justify-end pt-4">
                    <Button 
                      size="lg" 
                      onClick={handleNext}
                      disabled={!selectedType}
                      className="rounded-xl px-8 font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"
                    >
                      Next Step <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <button 
                    onClick={() => setStep(1)}
                    className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors mb-4"
                  >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to themes
                  </button>

                  <div className="text-center space-y-1 mb-8">
                    <h2 className="text-2xl font-semibold">Write your message</h2>
                    <p className="text-slate-500">Make it sweet, funny, or memorable</p>
                  </div>

                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="recipientName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base font-semibold">Who is this for?</FormLabel>
                            <FormControl>
                              <Input 
                                placeholder="e.g. Sarah, Mom, My Crush..." 
                                className="h-12 rounded-xl text-lg bg-slate-50 border-slate-200 focus:bg-white transition-all"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="content"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base font-semibold">Your Message</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Write something from the heart..." 
                                className="min-h-[150px] rounded-xl text-lg resize-none p-4 bg-slate-50 border-slate-200 focus:bg-white transition-all"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full rounded-xl text-lg font-bold py-6 shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:-translate-y-0.5 transition-all"
                        disabled={createMessage.isPending}
                      >
                        {createMessage.isPending ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Creating...
                          </>
                        ) : (
                          "Create & Generate QR"
                        )}
                      </Button>
                    </form>
                  </Form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </ThemeWrapper>
  );
}
