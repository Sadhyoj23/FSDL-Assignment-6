import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateVehicle } from "@/hooks/use-vehicles";
import { Car, Image as ImageIcon, DollarSign, Calendar, Gauge, Tag, AlignLeft } from "lucide-react";

const insertSchema = z.object({
  make: z.string().min(1, "Make is required"),
  model: z.string().min(1, "Model is required"),
  year: z.coerce.number().min(1900).max(new Date().getFullYear() + 1),
  price: z.coerce.number().min(0),
  mileage: z.coerce.number().min(0),
  condition: z.enum(["Excellent", "Good", "Fair"]),
  description: z.string().min(10, "Description needs to be longer"),
  imageUrl: z.string().url("Must be a valid URL").optional().or(z.literal("")),
});

type FormData = z.infer<typeof insertSchema>;

export function AddVehicleForm({ onSuccess }: { onSuccess?: () => void }) {
  const { mutate: createVehicle, isPending } = useCreateVehicle();
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(insertSchema),
    defaultValues: {
      condition: "Excellent"
    }
  });

  const onSubmit = (data: FormData) => {
    createVehicle({ ...data, imageUrl: data.imageUrl ?? "" }, {
      onSuccess: () => {
        reset();
        onSuccess?.();
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-white/80 flex items-center gap-2">
            <Car className="w-4 h-4 text-primary" /> Make
          </label>
          <input 
            {...register("make")}
            className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
            placeholder="e.g. Porsche"
          />
          {errors.make && <span className="text-xs text-destructive">{errors.make.message}</span>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-white/80 flex items-center gap-2">
            <Car className="w-4 h-4 text-primary" /> Model
          </label>
          <input 
            {...register("model")}
            className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
            placeholder="e.g. 911 GT3"
          />
          {errors.model && <span className="text-xs text-destructive">{errors.model.message}</span>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-white/80 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" /> Year
          </label>
          <input 
            type="number"
            {...register("year")}
            className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
            placeholder="2023"
          />
          {errors.year && <span className="text-xs text-destructive">{errors.year.message}</span>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-white/80 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-primary" /> Price ($)
          </label>
          <input 
            type="number"
            {...register("price")}
            className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
            placeholder="145000"
          />
          {errors.price && <span className="text-xs text-destructive">{errors.price.message}</span>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-white/80 flex items-center gap-2">
            <Gauge className="w-4 h-4 text-primary" /> Mileage
          </label>
          <input 
            type="number"
            {...register("mileage")}
            className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
            placeholder="12000"
          />
          {errors.mileage && <span className="text-xs text-destructive">{errors.mileage.message}</span>}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-white/80 flex items-center gap-2">
            <Tag className="w-4 h-4 text-primary" /> Condition
          </label>
          <select 
            {...register("condition")}
            className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all appearance-none"
          >
            <option value="Excellent">Excellent</option>
            <option value="Good">Good</option>
            <option value="Fair">Fair</option>
          </select>
          {errors.condition && <span className="text-xs text-destructive">{errors.condition.message}</span>}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-white/80 flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-primary" /> Image URL
        </label>
        <input 
          {...register("imageUrl")}
          className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
          placeholder="https://images.unsplash.com/..."
        />
        {errors.imageUrl && <span className="text-xs text-destructive">{errors.imageUrl.message}</span>}
        <p className="text-xs text-muted-foreground mt-1">Use an Unsplash image URL for best results.</p>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-white/80 flex items-center gap-2">
          <AlignLeft className="w-4 h-4 text-primary" /> Description
        </label>
        <textarea 
          {...register("description")}
          rows={4}
          className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
          placeholder="Detailed vehicle description..."
        />
        {errors.description && <span className="text-xs text-destructive">{errors.description.message}</span>}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full py-4 rounded-xl font-bold bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:transform-none"
      >
        {isPending ? "Adding Vehicle..." : "Add Vehicle to Inventory"}
      </button>
    </form>
  );
}
