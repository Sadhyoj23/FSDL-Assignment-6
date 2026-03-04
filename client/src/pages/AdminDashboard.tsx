import { useState } from "react";
import { useVehicles } from "@/hooks/use-vehicles";
import { useAppointments } from "@/hooks/use-appointments";
import { AddVehicleForm } from "@/components/admin/AddVehicleForm";
import { Car, CalendarDays, Plus, Activity } from "lucide-react";
import { formatCurrency, formatNumber } from "@/lib/utils";
import { format, parseISO } from "date-fns";
import { motion } from "framer-motion";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"vehicles" | "appointments" | "add">("appointments");
  
  const { data: vehicles, isLoading: vehiclesLoading } = useVehicles();
  const { data: appointments, isLoading: appointmentsLoading } = useAppointments();

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-display font-bold mb-2">Command Center</h1>
            <p className="text-muted-foreground">Manage inventory and customer test drives.</p>
          </div>

          {/* KPI Mini-cards */}
          <div className="flex gap-4">
            <div className="glass-panel px-6 py-3 rounded-xl flex items-center gap-4">
              <div className="p-2 bg-primary/20 rounded-lg text-primary">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-bold">{vehicles?.length || 0}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Vehicles</div>
              </div>
            </div>
            <div className="glass-panel px-6 py-3 rounded-xl flex items-center gap-4">
              <div className="p-2 bg-accent/20 rounded-lg text-accent">
                <CalendarDays className="w-5 h-5" />
              </div>
              <div>
                <div className="text-2xl font-bold">{appointments?.length || 0}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Bookings</div>
              </div>
            </div>
          </div>
        </div>

        {/* Custom Tabs */}
        <div className="flex space-x-2 bg-card p-1.5 rounded-2xl border border-white/5 mb-8 overflow-x-auto hide-scrollbar">
          <button
            onClick={() => setActiveTab("appointments")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-medium transition-all ${
              activeTab === "appointments" ? "bg-primary text-white shadow-md" : "text-muted-foreground hover:text-white hover:bg-white/5"
            }`}
          >
            <CalendarDays className="w-4 h-4" /> Appointments
          </button>
          <button
            onClick={() => setActiveTab("vehicles")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-medium transition-all ${
              activeTab === "vehicles" ? "bg-primary text-white shadow-md" : "text-muted-foreground hover:text-white hover:bg-white/5"
            }`}
          >
            <Car className="w-4 h-4" /> Inventory
          </button>
          <button
            onClick={() => setActiveTab("add")}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-medium transition-all ${
              activeTab === "add" ? "bg-white text-black shadow-md" : "text-muted-foreground hover:text-white hover:bg-white/5"
            }`}
          >
            <Plus className="w-4 h-4" /> Add Vehicle
          </button>
        </div>

        {/* Tab Content */}
        <div className="glass-panel rounded-3xl p-6 md:p-8 min-h-[500px]">
          {activeTab === "appointments" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-2xl font-display font-bold mb-6 flex items-center gap-3">
                <Activity className="w-6 h-6 text-primary" /> Recent Bookings
              </h2>
              
              {appointmentsLoading ? (
                <div className="animate-pulse space-y-4">
                  {[1, 2, 3].map(i => <div key={i} className="h-20 bg-white/5 rounded-xl"></div>)}
                </div>
              ) : !appointments?.length ? (
                <div className="text-center py-12 text-muted-foreground">No appointments found.</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-muted-foreground text-sm uppercase tracking-wider">
                        <th className="pb-4 font-medium">Customer</th>
                        <th className="pb-4 font-medium">Contact</th>
                        <th className="pb-4 font-medium">Vehicle ID</th>
                        <th className="pb-4 font-medium">Date & Time</th>
                        <th className="pb-4 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {appointments.map(apt => (
                        <tr key={apt.id} className="hover:bg-white/5 transition-colors">
                          <td className="py-4 font-medium">{apt.userName}</td>
                          <td className="py-4">
                            <div className="text-sm">{apt.userEmail}</div>
                            <div className="text-xs text-muted-foreground">{apt.userPhone}</div>
                          </td>
                          <td className="py-4">
                            <span className="bg-white/10 px-2 py-1 rounded text-xs">#{apt.vehicleId}</span>
                          </td>
                          <td className="py-4">
                            <div className="font-medium">{format(parseISO(apt.date), 'MMM d, yyyy')}</div>
                            <div className="text-sm text-primary">{apt.time}</div>
                          </td>
                          <td className="py-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                              apt.status === 'confirmed' ? 'bg-green-500/20 text-green-400' :
                              apt.status === 'cancelled' ? 'bg-red-500/20 text-red-400' :
                              'bg-yellow-500/20 text-yellow-400'
                            }`}>
                              {apt.status.toUpperCase()}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === "vehicles" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-2xl font-display font-bold mb-6">Current Inventory</h2>
              
              {vehiclesLoading ? (
                <div className="animate-pulse space-y-4">
                  {[1, 2, 3].map(i => <div key={i} className="h-20 bg-white/5 rounded-xl"></div>)}
                </div>
              ) : !vehicles?.length ? (
                <div className="text-center py-12 text-muted-foreground">Inventory is empty. Add a vehicle.</div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {vehicles.map(v => (
                    <div key={v.id} className="flex flex-col sm:flex-row items-center gap-6 p-4 rounded-2xl border border-white/5 bg-background/30 hover:bg-white/5 transition-colors">
                      <img src={v.imageUrl} alt={v.model} className="w-full sm:w-32 h-24 object-cover rounded-xl" />
                      <div className="flex-1 text-center sm:text-left">
                        <h4 className="font-bold text-lg">{v.year} {v.make} {v.model}</h4>
                        <p className="text-muted-foreground text-sm">{formatNumber(v.mileage)} mi • {v.condition}</p>
                      </div>
                      <div className="text-xl font-bold text-primary">
                        {formatCurrency(v.price)}
                      </div>
                      <div className="px-4 py-2 rounded-lg text-sm font-bold border border-white/10">
                        {v.isSold ? <span className="text-destructive">SOLD</span> : <span className="text-green-400">ACTIVE</span>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === "add" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="max-w-2xl mx-auto">
                <h2 className="text-2xl font-display font-bold mb-2">List a New Vehicle</h2>
                <p className="text-muted-foreground mb-8">Enter the details below to add a vehicle to the public catalog.</p>
                <AddVehicleForm onSuccess={() => setActiveTab("vehicles")} />
              </div>
            </motion.div>
          )}
        </div>

      </div>
    </div>
  );
}
