'use server';

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function bulkUserImport(usersList: Array<{
  email: string;
  name: string;
  role: "STUDENT" | "INSTRUCTOR" | "ADMIN";
}>) {
  try {
    const count = await db.user.createMany({
      data: usersList.map((u) => ({
        email: u.email,
        name: u.name,
        role: u.role,
        passwordHash: "$2b$10$UnX6H7h/6H2lRjMOn8H8L.4F66pP0uS1YgI8y/Qp71D3.H3L.00Y2", // default hashed pass
      })),
      skipDuplicates: true,
    });
    revalidatePath("/dashboard/admin");
    return { success: true, imported: count.count };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
