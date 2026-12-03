import type { ReactNode } from "react";
import { CircleAlert, CircleCheck } from "lucide-react";
import { cn } from "@/lib/cn";

type Tone = "danger" | "success" | "note";

const tones: Record<Tone, string> = {
  danger: "bg-danger-soft text-danger",
  success: "bg-success-soft text-success",
  note: "bg-marigold/20 text-ink",
};

/** Inline message. Errors are announced at once (role=alert); confirmations politely (role=status). */
export function Alert({ tone, children, className }: { tone: Tone; children: ReactNode; className?: string }) {
  const Icon = tone === "danger" ? CircleAlert : CircleCheck;
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={cn("flex gap-3 rounded-lg px-4 py-3 text-ui", tones[tone], className)}
    >
      {tone !== "note" && <Icon size={18} aria-hidden className="mt-0.5 shrink-0" />}
      <p>{children}</p>
    </div>
  );
}
