import React from "react";
import { createPortal } from "react-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ConfirmDialogProps {
  open: boolean;
  title?: React.ReactNode;
  description?: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  isLoading?: boolean;
  onCancel: () => void;
  onConfirm: () => void | Promise<void>;
  // optional test ids
  cancelTestId?: string;
  confirmTestId?: string;
}

// Renders a simple confirmation dialog into document.body using a portal.
// This avoids stacking context issues caused by transformed/positioned parents
// so the overlay always sits above other UI elements.
export default function ConfirmDialog({
  open,
  title = "Confirm",
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  isLoading = false,
  onCancel,
  onConfirm,
  cancelTestId,
  confirmTestId,
}: ConfirmDialogProps) {
  if (!open) return null;

  const modal = (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999] p-4">
      <div className="w-full max-w-sm">
        <Card className="p-4">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">{title}</h3>
            {description && <p className="text-sm text-muted-foreground">{description}</p>}
            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={onCancel} disabled={isLoading} data-testid={cancelTestId}>
                {cancelText}
              </Button>
              <Button onClick={onConfirm} disabled={isLoading} data-testid={confirmTestId}>
                {isLoading ? 'Working...' : confirmText}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  // If document is not available (SSR), just return null
  if (typeof document === "undefined") return null;

  return createPortal(modal, document.body);
}
