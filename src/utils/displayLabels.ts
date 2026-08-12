const labels: Record<string, string> = {
  STUDENT: "طالب",
  STAFF: "موظف",
  ADMIN: "مشرف",
  IT: "تقنية المعلومات",
  ACADEMIC: "أكاديمي",
  FINANCE: "مالي",
  GENERAL: "عام",
  OPEN: "مفتوحة",
  IN_PROGRESS: "قيد المعالجة",
  RESOLVED: "محلولة",
  CLOSED: "مغلقة",
  PENDING: "قيد الانتظار",
  CONFIRMED: "مؤكدة",
  CANCELLED: "ملغاة",
  TRANSCRIPT: "كشف درجات",
  ENROLLMENT_LETTER: "إفادة قيد",
  LEAVE_OF_ABSENCE: "إجازة دراسية",
  OTHER: "أخرى",
  APPROVED: "مقبول",
  REJECTED: "مرفوض",
  ALL: "الكل",
  STUDENTS: "الطلبة",
  LOW: "منخفضة",
  MEDIUM: "متوسطة",
  HIGH: "عالية",
};

export function toArabicLabel(value: string | null | undefined): string {
  if (!value) {
    return "";
  }
  return labels[value] ?? value;
}
