import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface DashboardStatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: "up" | "down" | "stable";
  change?: number;
  className?: string;
}

export function DashboardStatCard({
  label,
  value,
  icon,
  trend,
  change,
  className,
}: DashboardStatCardProps) {
  return (
    <Card className={cn("flex flex-col gap-3", className)}>
      <div className="flex items-center justify-between">
        <div className="w-10 h-10 rounded-2xl bg-primary/8 flex items-center justify-center">
          {icon}
        </div>
        {trend && (
          <div
            className={cn(
              "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full",
              trend === "up" && "bg-success-light text-success",
              trend === "down" && "bg-danger-light text-danger",
              trend === "stable" && "bg-gray-100 text-text-secondary"
            )}
          >
            {trend === "up" && <TrendingUp size={12} />}
            {trend === "down" && <TrendingDown size={12} />}
            {trend === "stable" && <Minus size={12} />}
            {change !== undefined && `${change > 0 ? "+" : ""}${change}%`}
          </div>
        )}
      </div>
      <div>
        <p className="text-2xl font-bold text-text-primary">{value}</p>
        <p className="text-xs text-text-secondary mt-0.5">{label}</p>
      </div>
    </Card>
  );
}
