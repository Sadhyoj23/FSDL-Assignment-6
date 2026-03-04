import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { useVehicles } from "@/hooks/use-vehicles";
import { VehicleCard } from "@/components/vehicles/VehicleCard";
import { motion } from "framer-motion";

export default function Catalog() {
  const { data: vehicles, isLoading } = useVehicles();
  const [search, setSearch] = useState("");
  const [filterCondition, setFilterCondition] = useState<string>("All");

  const filteredVehicles = vehicles?.filter(v => {
    const matchesSearch = `${v.make} ${v.model} ${v.year}`.toLowerCase().includes(search.toLowerCase());
    const matchesCondition = filterCondition === "All" || v.condition === filterCondition;
    return matchesSearch && matchesCondition;
  });

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Vehicle Inventory</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Browse our hand-picked selection of premium vehicles. Find your perfect match and book a test drive today.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="glass-panel p-4 rounded-2xl mb-12 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <input 
              type="text"
              placeholder="Search by make, model, or year..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-background/50 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            />
          </div>
          
          <div className="flex items-center gap-2 bg-background/50 border border-white/10 rounded-xl px-4 py-2 min-w-[200px]">
            <SlidersHorizontal className="text-muted-foreground w-5 h-5" />
            <select 
              value={filterCondition}
              onChange={(e) => setFilterCondition(e.target.value)}
              className="bg-transparent border-none text-white w-full focus:outline-none appearance-none font-medium cursor-pointer"
            >
              <option value="All">All Conditions</option>
              <option value="Excellent">Excellent</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
            </select>
          </div>
        </div>

        {/* Results */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="h-[400px] rounded-2xl bg-white/5 animate-pulse" />
            ))}
          </div>
        ) : filteredVehicles?.length === 0 ? (
          <div className="text-center py-20 border border-white/5 rounded-3xl bg-card/30">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-display font-bold mb-2">No vehicles found</h3>
            <p className="text-muted-foreground">Try adjusting your search criteria.</p>
            <button 
              onClick={() => {setSearch(""); setFilterCondition("All");}}
              className="mt-6 text-primary font-medium hover:underline"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredVehicles?.map(vehicle => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </motion.div>
        )}
        
      </div>
    </div>
  );
}
