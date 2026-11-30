import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { uploadImage } from "@/lib/admin";

export function ImageField({ value, onChange }: { value: string; onChange: (url: string) => void }) {
  const [busy, setBusy] = useState(false);
  return (
    <div className="flex items-center gap-4">
      {value ? (
        <img src={value} alt="" className="h-20 w-28 rounded-md object-cover" />
      ) : (
        <div className="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-xs text-muted-foreground">No photo</div>
      )}
      <label>
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (!file) return;
            setBusy(true);
            try {
              onChange(await uploadImage(file));
            } catch (err) {
              toast.error(err instanceof Error ? err.message : "Upload failed");
            } finally {
              setBusy(false);
            }
          }}
        />
        <Button type="button" variant="outline" size="sm" asChild disabled={busy}>
          <span className="cursor-pointer">{busy ? "Uploading…" : value ? "Change photo" : "Upload photo"}</span>
        </Button>
      </label>
    </div>
  );
}
