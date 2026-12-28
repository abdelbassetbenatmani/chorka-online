import { Alert, AlertDescription } from "@chorka/ui/components/alert";
import { CheckCircleIcon, WarningCircleIcon } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";

interface Props {
  variant: "success" | "destructive";
  children: ReactNode;
}

export function Notice({ variant, children }: Props) {
  const Icon = variant === "success" ? CheckCircleIcon : WarningCircleIcon;
  return (
    <Alert
      variant={variant === "success" ? "default" : "destructive"}
      role={variant === "success" ? "status" : "alert"}
      className={variant === "success" ? "mb-4 [&>svg]:text-profit" : "mb-4"}
    >
      <Icon />
      <AlertDescription className="text-foreground">
        <p className="min-w-0 wrap-anywhere">{children}</p>
      </AlertDescription>
    </Alert>
  );
}
