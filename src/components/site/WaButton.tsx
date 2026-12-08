import type { ReactNode } from "react";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const styles = {
  solid: "bg-primary text-primary-foreground hover:bg-foreground",
  outline: "border border-foreground/30 text-foreground hover:border-primary hover:text-primary bg-card",
  ghost: "border border-border text-primary hover:bg-primary hover:text-primary-foreground",
};

export function PillLink({ href, children, variant = "solid", className, label, external }: {
  href: string; children: ReactNode; variant?: keyof typeof styles; className?: string; label?: string; external?: boolean;
}) {
  return (
    <a href={href} aria-label={label} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn("inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors", styles[variant], className)}>
      {children}
    </a>
  );
}

export function WaLink(props: { message: string; children: ReactNode; variant?: keyof typeof styles; className?: string; label?: string }) {
  return <PillLink {...props} href={whatsappLink(props.message)} external />;
}
