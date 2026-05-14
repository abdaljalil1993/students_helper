export enum UserRole {
  STUDENT = "STUDENT",
  STAFF = "STAFF",
  ADMIN = "ADMIN",
}

export enum TicketCategory {
  IT = "IT",
  ACADEMIC = "ACADEMIC",
  FINANCE = "FINANCE",
  GENERAL = "GENERAL",
}

export enum TicketStatus {
  OPEN = "OPEN",
  IN_PROGRESS = "IN_PROGRESS",
  RESOLVED = "RESOLVED",
  CLOSED = "CLOSED",
}

export enum AppointmentStatus {
  PENDING = "PENDING",
  CONFIRMED = "CONFIRMED",
  CANCELLED = "CANCELLED",
}

export enum RequestType {
  TRANSCRIPT = "TRANSCRIPT",
  ENROLLMENT_LETTER = "ENROLLMENT_LETTER",
  LEAVE_OF_ABSENCE = "LEAVE_OF_ABSENCE",
  OTHER = "OTHER",
}

export enum RequestStatus {
  PENDING = "PENDING",
  APPROVED = "APPROVED",
  REJECTED = "REJECTED",
}

export enum AnnouncementAudience {
  ALL = "ALL",
  STUDENTS = "STUDENTS",
  STAFF = "STAFF",
}

export enum AnnouncementPriority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
}