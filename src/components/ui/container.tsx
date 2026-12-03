import type { ComponentProps, ElementType } from "react";
import { cn } from "@/lib/cn";

/** The one content width and side gutter, so every section shares the same left and right edges. */
export const containerStyles = "mx-auto w-full max-w-7xl px-4 sm:px-8";

type ContainerProps<T extends ElementType> = { as?: T } & ComponentProps<T>;

export function Container<T extends ElementType = "div">({ as, className, ...props }: ContainerProps<T>) {
  const Tag: ElementType = as ?? "div";
  return <Tag className={cn(containerStyles, className)} {...props} />;
}
