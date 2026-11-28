import { describe, expect, it } from "vitest";
import {
  AnonymousReportInput,
  hasFilledAnonymousReportHoneypot,
} from "./anonymous-report.functions";

describe("Báo cáo ẩn danh", () => {
  it("chấp nhận nội dung báo cáo không cần thông tin tài khoản", () => {
    const report = AnonymousReportInput.parse({
      incidentType: "Bắt nạt học đường",
      description: "Bạn cùng lớp thường xuyên trêu chọc mình.",
      severity: "medium",
    });

    expect(report.description).toBe("Bạn cùng lớp thường xuyên trêu chọc mình.");
    expect(report).not.toHaveProperty("reporter_id");
    expect(report).not.toHaveProperty("email");
  });

  it("từ chối nội dung quá ngắn hoặc dài hơn 5000 ký tự", () => {
    expect(() =>
      AnonymousReportInput.parse({
        incidentType: "Bắt nạt học đường",
        description: "Quá ngắn",
        severity: "medium",
      }),
    ).toThrow();

    expect(() =>
      AnonymousReportInput.parse({
        incidentType: "Bắt nạt học đường",
        description: "x".repeat(5001),
        severity: "medium",
      }),
    ).toThrow();
  });

  it("nhận diện dữ liệu điền vào trường ẩn để không lưu báo cáo rác", () => {
    expect(hasFilledAnonymousReportHoneypot("https://spam.example")).toBe(true);
    expect(hasFilledAnonymousReportHoneypot("   ")).toBe(false);
  });
});