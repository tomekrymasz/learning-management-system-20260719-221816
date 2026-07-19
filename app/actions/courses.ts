'use server';

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function createCourse(data: {
  title: string;
  description: string;
  price: number;
  instructorId: string;
}) {
  try {
    const course = await db.course.create({
      data: {
        title: data.title,
        description: data.description,
        price: data.price,
        instructorId: data.instructorId,
      },
    });
    revalidatePath("/courses");
    return { success: true, course };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

export async function addLesson(courseId: string, data: {
  title: string;
  content: string;
  videoUrl?: string;
  duration: number;
  order: number;
}) {
  try {
    const lesson = await db.lesson.create({
      data: {
        title: data.title,
        content: data.content,
        videoUrl: data.videoUrl,
        duration: data.duration,
        order: data.order,
        courseId,
      },
    });
    revalidatePath(`/courses/${courseId}`);
    return { success: true, lesson };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
