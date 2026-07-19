import React from "react";
import Link from "next/link";
import { BookOpen, Award, CheckCircle, Clock } from "lucide-react";

export default function StudentDashboard() {
  return (
    <div className="container py-8 flex-1">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Welcome back, Alex!</h1>
          <p className="text-slate-500">Track your learning goals and active schedules below.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/dashboard/grades" className="px-4 py-2 border rounded-md bg-white hover:bg-slate-50 text-sm font-medium">
            View Gradebook
          </Link>
          <Link href="/dashboard/progress" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm font-medium">
            Track Progress
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white border rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <div className="text-2xl font-bold">3</div>
            <div className="text-sm text-slate-500">Active Courses</div>
          </div>
        </div>
        <div className="bg-white border rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
            <CheckCircle className="h-6 w-6" />
          </div>
          <div>
            <div className="text-2xl font-bold">85%</div>
            <div className="text-sm text-slate-500">Avg Attendance</div>
          </div>
        </div>
        <div className="bg-white border rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
            <Clock className="h-6 w-6" />
          </div>
          <div>
            <div className="text-2xl font-bold">14 hrs</div>
            <div className="text-sm text-slate-500">Study Time</div>
          </div>
        </div>
        <div className="bg-white border rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <div className="text-2xl font-bold">2</div>
            <div className="text-sm text-slate-500">Certificates Earned</div>
          </div>
        </div>
      </div>

      <h2 className="text-xl font-bold text-slate-900 mb-4">My Enrolled Courses</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { id: "1", title: "Full Stack Web Development with Next.js", progress: 65, instructor: "Dr. Angela Yu" },
          { id: "2", title: "Advanced Data Structures & Algorithms", progress: 20, instructor: "Prof. Thomas" },
          { id: "3", title: "Product Management Foundations", progress: 100, instructor: "Sarah Jenkins" }
        ].map((course) => (
          <div key={course.id} className="bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
            <div className="h-32 bg-slate-200 flex items-center justify-center text-slate-400 font-bold">
              Course Thumbnail
            </div>
            <div className="p-5">
              <h3 className="font-bold text-lg mb-1">{course.title}</h3>
              <p className="text-sm text-slate-500 mb-4">By {course.instructor}</p>
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>Progress</span>
                <span>{course.progress}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 mb-4">
                <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${course.progress}%` }}></div>
              </div>
              <div className="flex gap-2">
                <Link href={`/courses/${course.id}`} className="flex-1 text-center py-2 border rounded-md text-sm hover:bg-slate-50">
                  Course Info
                </Link>
                <Link href={`/courses/${course.id}/lessons/1`} className="flex-1 text-center py-2 bg-indigo-600 text-white rounded-md text-sm hover:bg-indigo-700">
                  Resume
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
