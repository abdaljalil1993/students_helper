import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";
import { FAQ } from "../entities/FAQ";
import { UserRole } from "../entities/enums";
import { hashPassword } from "./password";

async function seed() {
  await AppDataSource.initialize();

  const userRepo = AppDataSource.getRepository(User);
  const faqRepo = AppDataSource.getRepository(FAQ);

  const adminExists = await userRepo.findOne({ where: { email: "admin@university.edu" } });
  if (!adminExists) {
    const admin = userRepo.create({
      fullName: "System Admin",
      email: "admin@university.edu",
      password: await hashPassword("Admin@123"),
      role: UserRole.ADMIN,
      department: "Administration",
    });
    await userRepo.save(admin);
  }

  const staffExists = await userRepo.findOne({ where: { email: "staff@university.edu" } });
  if (!staffExists) {
    const staff = userRepo.create({
      fullName: "Support Staff",
      email: "staff@university.edu",
      password: await hashPassword("Staff@123"),
      role: UserRole.STAFF,
      department: "Student Services",
    });
    await userRepo.save(staff);
  }

  const studentExists = await userRepo.findOne({ where: { email: "student@university.edu" } });
  if (!studentExists) {
    const student = userRepo.create({
      fullName: "Demo Student",
      email: "student@university.edu",
      password: await hashPassword("Student@123"),
      role: UserRole.STUDENT,
      department: "Computer Science",
    });
    await userRepo.save(student);
  }

  const faqCount = await faqRepo.count();
  if (faqCount === 0) {
    const faqs = faqRepo.create([
      {
        question: "How do I request my transcript?",
        answer: "Create an administrative request and select TRANSCRIPT type.",
        category: "Administration",
      },
      {
        question: "How can I reset my university email password?",
        answer: "Open an IT ticket and provide your student ID and contact number.",
        category: "IT",
      },
      {
        question: "How do I book an appointment with student services?",
        answer: "Use the appointments endpoint and select an available staff member.",
        category: "Student Services",
      },
    ]);
    await faqRepo.save(faqs);
  }

  console.log("Seed completed");
  await AppDataSource.destroy();
}

seed().catch(async (error) => {
  console.error("Seed failed:", error);
  if (AppDataSource.isInitialized) {
    await AppDataSource.destroy();
  }
  process.exit(1);
});