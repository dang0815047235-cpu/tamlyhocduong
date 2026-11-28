import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const AnonymousReportInput = z.object({
  incidentType: z.enum([
    "Bắt nạt học đường",
    "Bạo lực, xô xát",
    "Bắt nạt trên mạng",
    "Mâu thuẫn bạn bè",
    "Khó khăn tâm lý cá nhân",
    "Sự việc khác",
  ]),
  occurredAt: z.string().trim().max(200).optional(),
  location: z.string().trim().max(200).optional(),
  description: z.string().trim().min(10).max(5000),
  severity: z.enum(["low", "medium", "high"]),
  website: z.string().max(200).optional(),
}).strict();

export function hasFilledAnonymousReportHoneypot(website: string | undefined) {
  return Boolean(website?.trim());
}

export const submitAnonymousReport = createServerFn({ method: "POST" })
  .validator((value: unknown) => AnonymousReportInput.parse(value))
  .handler(async ({ data }) => {
    const { getRequestHeader, getRequestUrl } = await import("@tanstack/react-start/server");
    const origin = getRequestHeader("origin");
    let sameOrigin = false;

    try {
      sameOrigin = !!origin && new URL(origin).origin === getRequestUrl().origin;
    } catch {
      sameOrigin = false;
    }

    if (!sameOrigin) {
      throw new Error("Yêu cầu không hợp lệ. Vui lòng gửi biểu mẫu từ trang web này.");
    }

    if (hasFilledAnonymousReportHoneypot(data.website)) {
      return { ok: true as const };
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("reports").insert({
      reporter_id: null,
      is_anonymous: true,
      incident_type: data.incidentType,
      occurred_at: data.occurredAt || null,
      location: data.location || null,
      description: data.description,
      severity: data.severity,
      status: "new",
    });

    if (error) {
      console.error("Anonymous report insert failed", error.message);
      throw new Error("Không gửi được báo cáo. Vui lòng thử lại sau.");
    }

    return { ok: true as const };
  });
