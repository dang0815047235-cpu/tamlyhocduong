import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export const Route = createFileRoute("/dang-nhap")({
  head: () => ({
    meta: [
      { title: "Đăng nhập | Trợ lý tâm lý học đường THCS & THPT Phạm Văn Đồng" },
      {
        name: "description",
        content: "Đăng nhập hoặc tạo tài khoản học sinh, giáo viên để sử dụng trợ lý tư vấn tâm lý học đường.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { property: "og:title", content: "Đăng nhập | Trợ lý tâm lý học đường" },
      { property: "og:description", content: "Tài khoản dành cho học sinh và giáo viên Trường THCS & THPT Phạm Văn Đồng." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const { user, role, isAdmin, loading } = useAuth();
  const [busy, setBusy] = useState(false);

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [name, setName] = useState("");
  const [className, setClassName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [accountType, setAccountType] = useState<"student" | "teacher">("student");
  const [sentEmail, setSentEmail] = useState(false);

  // Quên mật khẩu
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSent, setForgotSent] = useState(false);

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) {
      toast.error("Vui lòng nhập địa chỉ email của bạn");
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.resetPasswordForEmail(forgotEmail.trim(), {
      redirectTo: `${window.location.origin}/dat-lai-mat-khau`,
    });
    setBusy(false);
    if (error) {
      toast.error(error.message);
    } else {
      setForgotSent(true);
      toast.success("Đã gửi liên kết đặt lại mật khẩu về email của bạn!");
    }
  };

  useEffect(() => {
    if (!loading && user) {
      if (isAdmin) {
        void navigate({ to: "/quan-tri", replace: true });
      } else if (role === "teacher") {
        void navigate({ to: "/giao-vien", replace: true });
      } else {
        void navigate({ to: "/tro-chuyen", replace: true });
      }
    }
  }, [user, role, isAdmin, loading, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: loginEmail.trim(),
      password: loginPassword,
    });
    setBusy(false);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Đăng nhập thành công!");
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Vui lòng nhập họ và tên.");
      return;
    }
    setBusy(true);
    const { data, error } = await supabase.auth.signUp({
      email: signupEmail.trim(),
      password: signupPassword,
      options: {
        data: {
          display_name: name.trim(),
          class_name: accountType === "student" ? className.trim() : null,
          account_type: accountType,
        },
      },
    });
    setBusy(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    if (!data.session) {
      setSentEmail(true);
      toast.success("Đã tạo tài khoản! Vui lòng kiểm tra email để xác nhận.");
    } else {
      toast.success("Tạo tài khoản thành công!");
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-10">
      <Link to="/" className="mb-6 flex items-center gap-2">
        <img
          src="/logo.png"
          alt="Logo trường"
          className="size-10 rounded-xl object-contain bg-background"
        />
        <span>
          <span className="block font-bold">Trợ lý tâm lý học đường</span>
          <span className="block text-xs text-muted-foreground">Trường THCS &amp; THPT Phạm Văn Đồng</span>
        </span>
      </Link>

      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Tài khoản của bạn</CardTitle>
          <CardDescription>
            Đăng nhập để trò chuyện, đặt lịch tư vấn và theo dõi báo cáo đã gửi.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {sentEmail ? (
            <div className="space-y-3 text-sm">
              <p className="font-medium">Hãy kiểm tra hộp thư của bạn.</p>
              <p className="text-muted-foreground">
                Chúng tôi đã gửi một liên kết xác nhận tới <strong>{signupEmail}</strong>. Sau khi bấm vào liên
                kết đó, bạn quay lại đây và đăng nhập.
              </p>
              <Button variant="outline" className="w-full" onClick={() => setSentEmail(false)}>
                Quay lại màn hình đăng nhập
              </Button>
            </div>
          ) : (
            <Tabs defaultValue="login">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Đăng nhập</TabsTrigger>
                <TabsTrigger value="signup">Tạo tài khoản</TabsTrigger>
              </TabsList>

              <TabsContent value="login">
                {forgotOpen ? (
                  <form onSubmit={handleForgotPassword} className="mt-4 space-y-4">
                    <div className="rounded-xl border border-border bg-muted/30 p-3 text-xs text-muted-foreground">
                      Nhập địa chỉ email tài khoản của bạn. Hệ thống sẽ gửi một liên kết an toàn để bạn đặt lại mật khẩu mới.
                    </div>
                    {forgotSent ? (
                      <div className="space-y-3 text-center text-sm">
                        <p className="font-semibold text-primary">Đã gửi email khôi phục!</p>
                        <p className="text-muted-foreground">
                          Vui lòng kiểm tra hộp thư (cả mục Spam/Quảng cáo nếu có) và bấm vào liên kết trong email.
                        </p>
                        <Button
                          type="button"
                          variant="outline"
                          className="w-full"
                          onClick={() => {
                            setForgotOpen(false);
                            setForgotSent(false);
                          }}
                        >
                          Quay lại đăng nhập
                        </Button>
                      </div>
                    ) : (
                      <>
                        <div className="space-y-2">
                          <Label htmlFor="forgot-email">Địa chỉ email</Label>
                          <Input
                            id="forgot-email"
                            type="email"
                            required
                            value={forgotEmail}
                            onChange={(e) => setForgotEmail(e.target.value)}
                            placeholder="ban@gmail.com"
                          />
                        </div>
                        <Button type="submit" className="w-full" disabled={busy}>
                          {busy ? "Đang gửi..." : "Gửi liên kết đặt lại mật khẩu"}
                        </Button>
                        <button
                          type="button"
                          onClick={() => setForgotOpen(false)}
                          className="w-full text-center text-xs text-muted-foreground hover:underline"
                        >
                          Hủy, quay lại đăng nhập
                        </button>
                      </>
                    )}
                  </form>
                ) : (
                  <form onSubmit={handleLogin} className="mt-4 space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="login-email">Email</Label>
                      <Input
                        id="login-email"
                        type="email"
                        required
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="ban@gmail.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="login-pass">Mật khẩu</Label>
                        <button
                          type="button"
                          onClick={() => {
                            setForgotOpen(true);
                            setForgotSent(false);
                            setForgotEmail(loginEmail);
                          }}
                          className="text-xs text-primary hover:underline"
                        >
                          Quên mật khẩu?
                        </button>
                      </div>
                      <Input
                        id="login-pass"
                        type="password"
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                      />
                    </div>
                    <Button type="submit" className="w-full" disabled={busy}>
                      {busy ? "Đang xử lý..." : "Đăng nhập"}
                    </Button>
                  </form>
                )}
              </TabsContent>

              <TabsContent value="signup">
                <form onSubmit={handleSignup} className="mt-4 space-y-4">
                  <div className="space-y-2">
                    <Label>Bạn là</Label>
                    <RadioGroup
                      value={accountType}
                      onValueChange={(v) => setAccountType(v as "student" | "teacher")}
                      className="grid grid-cols-2 gap-2"
                    >
                      <Label
                        htmlFor="role-student"
                        className="flex cursor-pointer items-center gap-2 rounded-xl border border-border p-3 text-sm hover:bg-secondary [&:has(:checked)]:border-primary [&:has(:checked)]:bg-primary/5"
                      >
                        <RadioGroupItem value="student" id="role-student" />
                        <span>Học sinh</span>
                      </Label>
                      <Label
                        htmlFor="role-teacher"
                        className="flex cursor-pointer items-center gap-2 rounded-xl border border-border p-3 text-sm hover:bg-secondary [&:has(:checked)]:border-primary [&:has(:checked)]:bg-primary/5"
                      >
                        <RadioGroupItem value="teacher" id="role-teacher" />
                        <span>Giáo viên</span>
                      </Label>
                    </RadioGroup>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="signup-name">Họ và tên</Label>
                    <Input
                      id="signup-name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Nguyễn Văn A"
                    />
                  </div>

                  {accountType === "student" && (
                    <div className="space-y-2">
                      <Label htmlFor="signup-class">Lớp (tùy chọn)</Label>
                      <Input
                        id="signup-class"
                        value={className}
                        onChange={(e) => setClassName(e.target.value)}
                        placeholder="Ví dụ: 10A1"
                      />
                    </div>
                  )}

                  {accountType === "teacher" && (
                    <div className="rounded-xl border border-primary/30 bg-primary/5 p-3 text-xs text-primary">
                      Tài khoản giáo viên sau khi tạo sẽ được quản trị viên duyệt trước khi có quyền tư vấn và xem
                      báo cáo.
                    </div>
                  )}

                  <div className="space-y-2">
                    <Label htmlFor="signup-email">Email</Label>
                    <Input
                      id="signup-email"
                      type="email"
                      required
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      placeholder="tenban@gmail.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-pass">Mật khẩu</Label>
                    <Input
                      id="signup-pass"
                      type="password"
                      required
                      minLength={6}
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      placeholder="Tối thiểu 6 ký tự"
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={busy}>
                    {busy ? "Đang tạo tài khoản..." : "Đăng ký"}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
