import { Link } from "wouter";
import { motion } from "framer-motion";
import { Search, ArrowRight, ShieldCheck, Zap, Award } from "lucide-react";
import { useVehicles } from "@/hooks/use-vehicles";
import { VehicleCard } from "@/components/vehicles/VehicleCard";

export default function Home() {
  const { data: vehicles, isLoading } = useVehicles();
  
  // Show 3 newest vehicles
  const featured = vehicles?.slice(0, 3) || [];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center pt-20 overflow-hidden">
        {/* landing page hero exotic car in dark neon setting */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=1920&q=80" 
            alt="Hero Car" 
            className="w-full h-full object-cover opacity-60"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-sm font-medium tracking-wide text-white/90">Premium Pre-Owned</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tight mb-6 leading-[1.1]">
              Find your next <br/>
              <span className="text-gradient">dream machine.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed">
              Experience a seamless journey to your next vehicle. Browse exclusive inventory, view transparent pricing, and book test drives instantly.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/catalog"
                className="px-8 py-4 rounded-xl font-bold text-lg bg-primary text-primary-foreground shadow-[0_0_40px_-10px_rgba(59,130,246,0.6)] hover:shadow-[0_0_60px_-15px_rgba(59,130,246,0.8)] hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
              >
                Browse Inventory <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                href="/admin"
                className="px-8 py-4 rounded-xl font-bold text-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:-translate-y-1 transition-all flex items-center justify-center"
              >
                Seller Portal
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-background border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col gap-4">
              <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center text-primary border border-primary/30">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-display font-bold">Verified Quality</h3>
              <p className="text-muted-foreground">Every vehicle undergoes a rigorous 150-point inspection to ensure pristine condition and performance.</p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center text-accent border border-accent/30">
                <Zap className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-display font-bold">Instant Booking</h3>
              <p className="text-muted-foreground">Skip the phone calls. Choose your preferred time slot and book your test drive instantly online.</p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="w-14 h-14 rounded-2xl bg-green-500/20 flex items-center justify-center text-green-500 border border-green-500/30">
                <Award className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-display font-bold">Transparent Pricing</h3>
              <p className="text-muted-foreground">No hidden fees or surprise charges. The price you see is the price you pay for your new ride.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Inventory */}
      <section className="py-24 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-display font-bold mb-4">Latest Arrivals</h2>
              <p className="text-muted-foreground text-lg">Fresh inventory, ready for the road.</p>
            </div>
            <Link href="/catalog" className="hidden sm:flex items-center gap-2 text-primary font-bold hover:text-blue-400 transition-colors">
              View All <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-96 rounded-2xl bg-white/5 animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featured.map(vehicle => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          )}
          
          <div className="mt-8 sm:hidden">
            <Link href="/catalog" className="w-full py-4 rounded-xl border border-white/10 flex items-center justify-center gap-2 font-bold hover:bg-white/5">
              View All Inventory
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
