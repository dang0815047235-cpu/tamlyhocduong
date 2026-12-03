import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const EmergencyReportInput = z.object({
  description: z.string().trim().min(10).max(5000),
  website: z.string().max(200).optional(),
}).strict();

export function hasFilledEmergencyReportHoneypot(website: string | undefined) {
  return Boolean(website?.trim());
}

export function buildEmergencyReportRecord(description: string) {
  return {
    reporter_id: null,
    is_anonymous: true,
    incident_type: "Sự việc khác",
    occurred_at: null,
    location: null,
    description,
    severity: "high" as const,
    status: "new" as const,
  };
}

export const submitEmergencyReport = createServerFn({ method: "POST" })
  .validator((value: unknown) => EmergencyReportInput.parse(value))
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

    if (hasFilledEmergencyReportHoneypot(data.website)) {
      return { ok: true as const };
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("reports")
      .insert(buildEmergencyReportRecord(data.description));

    if (error) {
      console.error("Emergency report insert failed", error.message);
      throw new Error("Không gửi được báo cáo khẩn cấp. Vui lòng thử lại sau.");
    }

    return { ok: true as const };
  });