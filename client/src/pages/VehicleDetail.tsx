import { useRoute } from "wouter";
import { useState } from "react";
import { useVehicle } from "@/hooks/use-vehicles";
import { Calendar, Gauge, Tag, Check, Info, ArrowLeft, CalendarCheck } from "lucide-react";
import { Link } from "wouter";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { BookingModal } from "@/components/appointments/BookingModal";
import { motion } from "framer-motion";

export default function VehicleDetail() {
  const [, params] = useRoute("/vehicle/:id");
  const id = params?.id ? parseInt(params.id, 10) : 0;
  
  const { data: vehicle, isLoading, isError } = useVehicle(id);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen pt-28 flex justify-center items-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (isError || !vehicle) {
    return (
      <div className="min-h-screen pt-28 flex flex-col justify-center items-center text-center px-4">
        <h2 className="text-3xl font-bold mb-4">Vehicle Not Found</h2>
        <p className="text-muted-foreground mb-8">The vehicle you're looking for doesn't exist or has been removed.</p>
        <Link href="/catalog" className="text-primary hover:underline flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Inventory
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/catalog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-white transition-colors mb-8 font-medium">
          <ArrowLeft className="w-4 h-4" /> Back to Inventory
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Image & Quick Specs */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative bg-card mb-8">
              {vehicle.isSold && (
                <div className="absolute top-6 right-6 z-20 bg-destructive text-white text-sm font-bold px-4 py-2 rounded-full uppercase tracking-wider shadow-lg">
                  Sold Out
                </div>
              )}
              <img 
                src={vehicle.imageUrl || "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80"} 
                alt={`${vehicle.make} ${vehicle.model}`}
                className="w-full h-auto object-cover aspect-video"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-card border border-white/5 p-6 rounded-2xl text-center">
                <Calendar className="w-6 h-6 text-primary mx-auto mb-2" />
                <div className="text-sm text-muted-foreground">Year</div>
                <div className="font-bold text-lg">{vehicle.year}</div>
              </div>
              <div className="bg-card border border-white/5 p-6 rounded-2xl text-center">
                <Gauge className="w-6 h-6 text-primary mx-auto mb-2" />
                <div className="text-sm text-muted-foreground">Mileage</div>
                <div className="font-bold text-lg">{formatNumber(vehicle.mileage)} mi</div>
              </div>
              <div className="bg-card border border-white/5 p-6 rounded-2xl text-center">
                <Tag className="w-6 h-6 text-primary mx-auto mb-2" />
                <div className="text-sm text-muted-foreground">Condition</div>
                <div className="font-bold text-lg">{vehicle.condition}</div>
              </div>
            </div>
          </motion.div>

          {/* Right: Details & Booking */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col">
            <div className="mb-2 text-primary font-bold tracking-wider uppercase text-sm">
              {vehicle.condition} Condition
            </div>
            <h1 className="text-5xl font-display font-extrabold mb-2">
              {vehicle.year} {vehicle.make}
            </h1>
            <h2 className="text-3xl text-white/80 font-medium mb-6">
              {vehicle.model}
            </h2>
            
            <div className="text-4xl font-bold text-white mb-8">
              {formatCurrency(vehicle.price)}
            </div>

            <div className="prose prose-invert max-w-none mb-10">
              <h3 className="text-xl font-display flex items-center gap-2 mb-4">
                <Info className="w-5 h-5 text-primary" /> Vehicle Overview
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed whitespace-pre-wrap">
                {vehicle.description}
              </p>
            </div>

            <div className="mt-auto glass-panel p-8 rounded-3xl">
              <h3 className="text-2xl font-display font-bold mb-4">Ready to get behind the wheel?</h3>
              <p className="text-muted-foreground mb-8">
                Schedule a personal test drive. We'll prepare the vehicle and have an agent ready to assist you.
              </p>
              
              <button 
                onClick={() => setIsBookingOpen(true)}
                disabled={vehicle.isSold}
                className="w-full py-5 rounded-2xl font-bold text-lg bg-gradient-to-r from-primary to-blue-500 text-white shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1 transition-all disabled:opacity-50 disabled:transform-none disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                <CalendarCheck className="w-6 h-6" />
                {vehicle.isSold ? "Vehicle Unavailable" : "Book Test Drive"}
              </button>
              
              <ul className="mt-6 space-y-3">
                <li className="flex items-center gap-3 text-sm text-white/70">
                  <Check className="w-4 h-4 text-green-500" /> No commitment required
                </li>
                <li className="flex items-center gap-3 text-sm text-white/70">
                  <Check className="w-4 h-4 text-green-500" /> Cancel or reschedule anytime
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>

      <BookingModal 
        vehicle={vehicle} 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
      />
    </div>
  );
}
