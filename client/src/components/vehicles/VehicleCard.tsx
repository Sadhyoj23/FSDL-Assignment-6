import { Link } from "wouter";
import { Gauge, Calendar, Tag, ChevronRight } from "lucide-react";
import type { Vehicle } from "@shared/schema";
import { formatCurrency, formatNumber } from "@/lib/utils";

interface VehicleCardProps {
  vehicle: Vehicle;
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  return (
    <Link 
      href={`/vehicle/${vehicle.id}`}
      className="group relative flex flex-col bg-card rounded-2xl overflow-hidden border border-white/5 shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-1"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity" />
        <img 
          src={vehicle.imageUrl || "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80"} 
          alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`} 
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        />
        {vehicle.isSold && (
          <div className="absolute top-4 right-4 z-20 bg-destructive/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
            Sold
          </div>
        )}
        <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-end">
          <div>
            <h3 className="font-display font-bold text-2xl text-white drop-shadow-md">
              {vehicle.make}
            </h3>
            <p className="text-white/90 font-medium">{vehicle.model}</p>
          </div>
          <div className="bg-primary text-white font-bold px-4 py-2 rounded-xl shadow-lg">
            {formatCurrency(vehicle.price)}
          </div>
        </div>
      </div>

      {/* Details Container */}
      <div className="p-6 flex flex-col flex-1">
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/5 border border-white/5">
            <Calendar className="w-5 h-5 text-muted-foreground mb-1" />
            <span className="text-sm font-semibold">{vehicle.year}</span>
          </div>
          <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/5 border border-white/5">
            <Gauge className="w-5 h-5 text-muted-foreground mb-1" />
            <span className="text-sm font-semibold">{formatNumber(vehicle.mileage)}mi</span>
          </div>
          <div className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/5 border border-white/5 text-center">
            <Tag className="w-5 h-5 text-muted-foreground mb-1" />
            <span className="text-xs font-semibold truncate w-full">{vehicle.condition}</span>
          </div>
        </div>

        <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between text-primary font-medium group-hover:text-blue-400 transition-colors">
          <span>View Details & Book</span>
          <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
}
