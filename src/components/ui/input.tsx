import { cn } from "@/lib/utils";
import { Search } from "lucide-react";
import { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, icon, ...props }, ref) => {
    return (
      <div className="relative">
        {icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-tertiary">
            {icon}
          </div>
        )}
        <input
          ref={ref}
          className={cn(
            "w-full h-12 bg-surface border border-border rounded-[var(--radius-input)] text-sm text-text-primary placeholder:text-text-tertiary outline-none transition-all duration-200",
            "focus:border-primary focus:ring-2 focus:ring-primary/10",
            icon ? "pl-11 pr-4" : "px-4",
            className
          )}
          {...props}
        />
      </div>
    );
  }
);
Input.displayName = "Input";

function SearchInput({ className, ...props }: Omit<InputProps, "icon">) {
  return (
    <Input
      icon={<Search size={18} />}
      placeholder="Rechercher un professionnel, une pharmacie..."
      className={cn("shadow-soft", className)}
      {...props}
    />
  );
}

export { Input, SearchInput };
