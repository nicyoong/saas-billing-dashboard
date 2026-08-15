"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { forwardRef } from "react";

const DialogOverlay = forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-black/60 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    )}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

const DrawerContent = forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & { side?: "left" | "right" }
>(({ className, side = "right", ...props }, ref) => {
  const isLeft = side === "left";
  return (
    <DialogPrimitive.Portal>
      <DialogOverlay />
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          `fixed top-0 ${isLeft ? "left-0" : "right-0"} z-50 h-full w-80 border-l border-border bg-surface shadow-xl shadow-black/50 transition-transform duration-200`,
          "data-[state=open]:animate-in data-[state=closed]:animate-out",
          isLeft
            ? "data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left"
            : "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b border-border">
          <DialogPrimitive.Title className="text-sm font-semibold text-foreground" />
          <DialogPrimitive.Close className="rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-blue-400/20">
            <X className="h-4 w-4 text-gray-400" />
            <span className="sr-only">Close</span>
          </DialogPrimitive.Close>
        </div>
        <div className={cn("overflow-y-auto px-4 py-4", className)}>
          {props.children}
        </div>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
});
DrawerContent.displayName = "DrawerContent";

export { DrawerContent };
