import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { 
  Globe, 
  MessageSquareHeart, 
  BookOpenCheck, 
  ShieldAlert, 
  Phone,
  HelpCircle
} from "lucide-react";

interface UserGuideDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UserGuideDialog({ open, onOpenChange }: UserGuideDialogProps) {
  const steps = [
    {
      step: 1,
      icon: Globe,
      color: "bg-primary/10 text-primary border-primary/20",
      title: "Truy cập hệ thống",
      desc: "Mở web app Trợ lý ảo hỗ trợ tư vấn tâm lý học đường bằng đường dẫn hoặc mã QR; chọn mục Bắt đầu trò chuyện hoặc các mục trên thanh điều hướng (Trang chủ, Trò chuyện, Kiểm tra cảm xúc, Đặt lịch, Báo cáo, Thư viện).",
    },
    {
      step: 2,
      icon: MessageSquareHeart,
      color: "bg-teal-500/10 text-teal-600 border-teal-500/20",
      title: "Trò chuyện và kiểm tra cảm xúc",
      desc: "Chia sẻ khó khăn học tập, bạn bè hoặc áp lực tâm lý với AI Chatbot và làm bài Kiểm tra cảm xúc để nhận đánh giá sàng lọc bước đầu cùng gợi ý hướng hỗ trợ phù hợp.",
    },
    {
      step: 3,
      icon: BookOpenCheck,
      color: "bg-amber-500/10 text-amber-600 border-amber-500/20",
      title: "Tra cứu kỹ năng và đặt lịch tư vấn",
      desc: "Xem tài liệu rèn luyện kỹ năng tại Thư viện; chọn Đặt lịch để đăng ký buổi tư vấn trực tiếp với giáo viên phụ trách.",
    },
    {
      step: 4,
      icon: ShieldAlert,
      color: "bg-destructive/10 text-destructive border-destructive/20",
      title: "Báo cáo sự việc và hỗ trợ khẩn cấp",
      desc: (
        <>
          Sử dụng mục <strong>Báo cáo</strong> (có tùy chọn ẩn danh) khi gặp hoặc chứng kiến bắt nạt, xung đột, bạo lực học đường, cần chia sẻ, tâm tư; nếu nguy cấp, liên hệ ngay Thầy Cô (ở gần hoặc liên hệ qua sđt trực tổ Tư vấn tâm lý nhà trường), người lớn hoặc gọi tổng đài{" "}
          <strong className="text-destructive">111</strong> (Tổng đài bảo vệ trẻ em);{" "}
          <strong className="text-destructive">113</strong> (Cảnh sát).
          <div className="mt-2 rounded-lg border border-border/80 bg-secondary/50 p-2 text-xs text-foreground/90">
            💡 <em>Giáo viên đăng nhập qua <strong>Bảng điều khiển giáo viên</strong>; <strong>Tài khoản giáo viên</strong> để theo dõi và hỗ trợ học sinh.</em>
          </div>
        </>
      ),
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto p-5 sm:p-6">
        <DialogHeader className="text-left">
          <div className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <HelpCircle className="size-5" />
            </span>
            <div>
              <DialogTitle className="text-base font-bold sm:text-lg">
                HƯỚNG DẪN SỬ DỤNG TRỢ LÝ ẢO
              </DialogTitle>
              <DialogDescription className="text-xs sm:text-sm">
                Hệ thống hỗ trợ tư vấn tâm lý học đường — Trường THCS & THPT Phạm Văn Đồng
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="mt-3 space-y-3">
          {steps.map((item) => (
            <div
              key={item.step}
              className="flex items-start gap-3 rounded-xl border border-border/70 bg-card p-3.5 transition-colors hover:border-border sm:p-4"
            >
              <span
                className={`flex size-8 shrink-0 items-center justify-center rounded-lg border text-sm font-bold sm:size-9 ${item.color}`}
              >
                <item.icon className="size-4 sm:size-5" />
              </span>
              <div className="flex-1 space-y-1">
                <h4 className="text-sm font-semibold text-foreground sm:text-base">
                  <span className="mr-1 text-primary">{item.step}.</span>
                  {item.title}
                </h4>
                <div className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-2.5 text-xs text-destructive">
          <div className="flex items-center gap-1.5 font-medium">
            <Phone className="size-4" />
            <span>Đường dây nóng khẩn cấp:</span>
          </div>
          <div className="flex items-center gap-3 font-bold">
            <span>Tổng đài 111</span>
            <span>•</span>
            <span>Khẩn cấp 113</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
