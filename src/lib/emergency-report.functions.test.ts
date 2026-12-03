import { describe, expect, it } from "vitest";
import {
  buildEmergencyReportRecord,
  EmergencyReportInput,
  hasFilledEmergencyReportHoneypot,
} from "./emergency-report.functions";

describe("Báo cáo khẩn cấp", () => {
  it("chấp nhận nội dung gửi công khai mà không yêu cầu thông tin tài khoản", () => {
    const report = EmergencyReportInput.parse({
      description: "Bạn cùng lớp đang đe dọa mình sau giờ học.",
    });

    expect(report.description).toBe("Bạn cùng lớp đang đe dọa mình sau giờ học.");
  });

  it("luôn lưu báo cáo công khai ở mức khẩn cấp và không gắn với tài khoản người gửi", () => {
    const record = buildEmergencyReportRecord("Bạn cùng lớp đang đe dọa mình sau giờ học.");

    expect(record.severity).toBe("high");
    expect(record.reporter_id).toBeNull();
    expect(record.is_anonymous).toBe(true);
    expect(record.status).toBe("new");
  });

  it("từ chối nội dung quá ngắn hoặc dài hơn 5000 ký tự", () => {
    expect(() => EmergencyReportInput.parse({ description: "Quá ngắn" })).toThrow();
    expect(() => EmergencyReportInput.parse({ description: "x".repeat(5001) })).toThrow();
  });

  it("nhận diện dữ liệu điền vào trường ẩn để bỏ qua gửi rác", () => {
    expect(hasFilledEmergencyReportHoneypot("https://spam.example")).toBe(true);
    expect(hasFilledEmergencyReportHoneypot("   ")).toBe(false);
  });
});