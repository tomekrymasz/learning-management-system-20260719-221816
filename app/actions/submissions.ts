'use server';

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function submitQuizAnswers(userId: string, quizId: string, answers: any) {
  try {
    const submission = await db.submission.create({
      data: {
        userId,
        quizId,
        answers,
        graded: true,
      },
    });
    revalidatePath("/dashboard/grades");
    return { success: true, submission };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function submitAssignmentFile(userId: string, assignmentId: string, fileUrl: string) {
  try {
    const submission = await db.submission.create({
      data: {
        userId,
        assignmentId,
        fileUrl,
        graded: false,
      },
    });
    revalidatePath("/dashboard/student");
    return { success: true, submission };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
