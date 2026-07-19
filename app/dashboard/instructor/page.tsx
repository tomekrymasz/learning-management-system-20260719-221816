import React from "react";
import Link from "next/link";
import { Plus, Users, BookOpen, FileSpreadsheet, MessageSquare } from "lucide-react";

export default function InstructorDashboard() {
  return (
    <div className="container py-8 flex-1">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Instructor Studio</h1>
          <p className="text-slate-500">Design curriculums and evaluate student submissions.</p>
        </div>
        <Link href="/courses" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 flex items-center gap-2 text-sm font-medium">
          <Plus className="h-4 w-4" /> Create Course
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white border rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <div className="text-2xl font-bold">1,240</div>
            <div className="text-sm text-slate-500">Active Students</div>
          </div>
        </div>
        <div className="bg-white border rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <div className="text-2xl font-bold">4</div>
            <div className="text-sm text-slate-500">My Courses</div>
          </div>
        </div>
        <div className="bg-white border rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
            <FileSpreadsheet className="h-6 w-6" />
          </div>
          <div>
            <div className="text-2xl font-bold">18</div>
            <div className="text-sm text-slate-500">Pending Grades</div>
          </div>
        </div>
        <div className="bg-white border rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
            <MessageSquare className="h-6 w-6" />
          </div>
          <div>
            <div className="text-2xl font-bold">94%</div>
            <div className="text-sm text-slate-500">Forum Response</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-2 bg-white border rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-lg mb-4">My Managed Courses</h3>
          <div className="space-y-4">
            {[
              { id: "1", title: "Web Dev BootCamp", students: 512, published: true },
              { id: "2", title: "React Native Masterclass", students: 310, published: true },
              { id: "3", title: "UI/UX Design Patterns", students: 418, published: false }
            ].map((course) => (
              <div key={course.id} className="flex items-center justify-between border-b pb-4 last:border-b-0 last:pb-0">
                <div>
                  <h4 className="font-semibold text-slate-900">{course.title}</h4>
                  <p className="text-sm text-slate-500">{course.students} enrolled</p>
                </div>
                <div className="flex gap-2">
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${course.published ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-50 text-slate-600'}`}>
                    {course.published ? 'Published' : 'Draft'}
                  </span>
                  <Link href={`/courses/${course.id}`} className="text-sm text-indigo-600 hover:underline">Edit</Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-lg mb-4">Pending Peer Submissions</h3>
          <div className="space-y-4">
            {[
              { id: "s1", student: "Emma Watson", task: "CSS Flexbox Lab" },
              { id: "s2", student: "Daniel R.", task: "SQL Schema Design" },
            ].map((sub) => (
              <div key={sub.id} className="text-sm space-y-1">
                <div className="font-semibold">{sub.student}</div>
                <div className="text-slate-500 text-xs">{sub.task}</div>
                <Link href={`/courses/1/assignments/1`} className="text-indigo-600 text-xs block hover:underline">Grade submission →</Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
