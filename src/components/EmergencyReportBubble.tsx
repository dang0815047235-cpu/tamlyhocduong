import { useRef, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { MessageCircle, Phone, Send, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitEmergencyReport } from "@/lib/emergency-report.functions";

export function EmergencyReportBubble() {
  const submitReport = useServerFn(submitEmergencyReport);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [description, setDescription] = useState("");
  const [pending, setPending] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedDescription = description.trim();

    if (trimmedDescription.length < 10) {
      toast.error("Bạn hãy mô tả sự việc ít nhất 10 ký tự nhé.");
      return;
    }

    setPending(true);
    try {
      await submitReport({
        data: {
          description: trimmedDescription,
          website: honeypotRef.current?.value ?? "",
        },
      });
      toast.success("Báo cáo khẩn cấp đã được gửi tới thầy cô.");
      setDescription("");
      setOpen(false);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Không gửi được báo cáo khẩn cấp.");
    } finally {
      setPending(false);
    }
  };

  return (
    <>
      <Button
        type="button"
        variant="destructive"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label="Mở báo cáo khẩn cấp"
        className="fixed bottom-4 right-4 z-40 h-12 max-w-[calc(100vw-2rem)] gap-2 rounded-full px-4 shadow-lg"
      >
        <MessageCircle className="size-5" />
        <span>Báo cáo khẩn cấp</span>
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-[calc(100vw-2rem)] max-h-[85dvh] overflow-y-auto sm:rounded-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <ShieldAlert className="size-5" /> Báo cáo khẩn cấp
            </DialogTitle>
            <DialogDescription>
              Nếu bạn đang gặp nguy hiểm ngay lúc này, hãy tìm người lớn ở gần và gọi 111 hoặc 113.
            </DialogDescription>
          </DialogHeader>

          <div className="flex gap-2">
            <Button asChild variant="outline" className="flex-1">
              <a href="tel:111"><Phone /> Gọi 111</a>
            </Button>
            <Button asChild variant="outline" className="flex-1">
              <a href="tel:113"><Phone /> Gọi 113</a>
            </Button>
          </div>

          <p className="text-sm text-muted-foreground">
            Không cần đăng nhập. Báo cáo không lưu tài khoản người gửi và được chuyển tới thầy cô ở mức khẩn cấp.
          </p>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
              <Label htmlFor="emergency-website">Website</Label>
              <Input id="emergency-website" ref={honeypotRef} autoComplete="off" tabIndex={-1} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="emergency-description">Tóm tắt sự việc</Label>
              <Textarea
                id="emergency-description"
                rows={4}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Điều gì đang xảy ra? Bạn có thể gửi mà không ghi tên."
                minLength={10}
                maxLength={5000}
                required
              />
            </div>
            <Button type="submit" variant="destructive" className="w-full" disabled={pending}>
              <Send className="size-4" />
              {pending ? "Đang gửi..." : "Gửi báo cáo khẩn cấp"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}