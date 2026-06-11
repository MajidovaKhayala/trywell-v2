import Link from "next/link";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils/cn";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
};

const variants = {
  primary: "bg-brand-500 text-white hover:bg-brand-600",
  secondary: "bg-navy text-white hover:bg-brand-950",
  ghost: "bg-white text-ink hover:bg-brand-50"
};

export function Button({
  asChild,
  className,
  variant = "primary",
  href,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300",
    variants[variant],
    className
  );

  if (href) {
    return (
      <Link className={classes} href={href}>
        {props.children}
      </Link>
    );
  }

  const Comp = asChild ? Slot : "button";
  return <Comp className={classes} {...props} />;
}
