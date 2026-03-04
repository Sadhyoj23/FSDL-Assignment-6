import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Clock, User, Mail, Phone, X, CheckCircle2 } from "lucide-react";
import { useCreateAppointment } from "@/hooks/use-appointments";
import type { Vehicle } from "@shared/schema";
import { motion, AnimatePresence } from "framer-motion";

const bookingSchema = z.object({
  userName: z.string().min(2, "Name is required"),
  userEmail: z.string().email("Invalid email address"),
  userPhone: z.string().min(10, "Valid phone number required"),
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface BookingModalProps {
  vehicle: Vehicle;
  isOpen: boolean;
  onClose: () => void;
}

export function BookingModal({ vehicle, isOpen, onClose }: BookingModalProps) {
  const { mutateAsync: createAppointment, isPending } = useCreateAppointment();
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = async (data: BookingFormData) => {
    try {
      await createAppointment({
        vehicleId: vehicle.id,
        ...data,
      });
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        reset();
        onClose();
      }, 3000);
    } catch (error) {
      console.error(error);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4 sm:px-0">
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          onClick={onClose}
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }} 
          animate={{ opacity: 1, scale: 1, y: 0 }} 
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-card rounded-3xl border border-white/10 shadow-2xl overflow-hidden z-10"
        >
          <div className="absolute top-4 right-4">
            <button 
              onClick={onClose}
              className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-muted-foreground hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-8">
            {isSuccess ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <motion.div 
                  initial={{ scale: 0 }} animate={{ scale: 1 }} 
                  className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mb-6"
                >
                  <CheckCircle2 className="w-10 h-10" />
                </motion.div>
                <h3 className="text-3xl font-display font-bold text-white mb-2">Test Drive Booked!</h3>
                <p className="text-muted-foreground text-lg max-w-sm">
                  We've reserved the {vehicle.make} {vehicle.model} for you. Check your email for confirmation details.
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-3xl font-display font-bold text-white mb-2">Book a Test Drive</h2>
                <p className="text-muted-foreground mb-8">
                  Experience the {vehicle.year} {vehicle.make} {vehicle.model} firsthand.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80 flex items-center gap-2">
                      <User className="w-4 h-4 text-primary" /> Full Name
                    </label>
                    <input 
                      {...register("userName")}
                      className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                      placeholder="John Doe"
                    />
                    {errors.userName && <p className="text-destructive text-sm mt-1">{errors.userName.message}</p>}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white/80 flex items-center gap-2">
                        <Mail className="w-4 h-4 text-primary" /> Email
                      </label>
                      <input 
                        {...register("userEmail")}
                        type="email"
                        className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        placeholder="john@example.com"
                      />
                      {errors.userEmail && <p className="text-destructive text-sm mt-1">{errors.userEmail.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white/80 flex items-center gap-2">
                        <Phone className="w-4 h-4 text-primary" /> Phone
                      </label>
                      <input 
                        {...register("userPhone")}
                        className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                        placeholder="(555) 123-4567"
                      />
                      {errors.userPhone && <p className="text-destructive text-sm mt-1">{errors.userPhone.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white/80 flex items-center gap-2">
                        <CalendarIcon className="w-4 h-4 text-primary" /> Date
                      </label>
                      <input 
                        {...register("date")}
                        type="date"
                        min={format(new Date(), 'yyyy-MM-dd')}
                        className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all [color-scheme:dark]"
                      />
                      {errors.date && <p className="text-destructive text-sm mt-1">{errors.date.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white/80 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-primary" /> Time
                      </label>
                      <select 
                        {...register("time")}
                        className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all appearance-none"
                      >
                        <option value="">Select Time</option>
                        <option value="09:00">09:00 AM</option>
                        <option value="10:30">10:30 AM</option>
                        <option value="12:00">12:00 PM</option>
                        <option value="14:00">02:00 PM</option>
                        <option value="16:00">04:00 PM</option>
                        <option value="17:30">05:30 PM</option>
                      </select>
                      {errors.time && <p className="text-destructive text-sm mt-1">{errors.time.message}</p>}
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isPending}
                      className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-primary to-blue-500 text-white shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:transform-none transition-all"
                    >
                      {isPending ? "Confirming..." : "Confirm Booking"}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
