import React from "react";
import Link from "next/link";
import { CheckCircle, Clock, Video, FileText, ArrowLeft } from "lucide-react";

export default function CourseDetail({ params }: { params: { id: string } }) {
  const currentId = params.id;

  return (
    <div className="container py-8 flex-1">
      <Link href="/courses" className="flex items-center gap-1 text-slate-500 hover:text-indigo-600 text-sm font-semibold mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to Catalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <span className="text-xs uppercase tracking-wider font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded">Best Seller</span>
            <h1 className="text-4xl font-extrabold text-slate-900 mt-3">Full Stack Web Development with Next.js 14</h1>
            <p className="text-slate-600 text-lg mt-2">
              Learn the React Server Component paradigm, route handlers, middleware, and database operations with real deployments.
            </p>
          </div>

          <div className="border rounded-xl p-6 bg-white space-y-4">
            <h3 className="font-bold text-lg">What you'll master</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-slate-700">
              <div className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
                <span>Next.js 14 App Router fundamentals</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
                <span>Modern SQL Database setup and query optimization</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
                <span>Robust Auth design (OAuth & Session standards)</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
                <span>Production scale monorepo management</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-xl">Interactive Curriculum Syllabus</h3>
            <div className="space-y-3">
              {[
                { order: 1, title: "Next.js Core Concepts", type: "Video Lesson", duration: "18 mins" },
                { order: 2, title: "RSC Patterns and Server Actions", type: "Hands-on Quiz", duration: "12 mins" },
                { order: 3, title: "Database modeling with Prisma", type: "Video Lesson", duration: "25 mins" },
                { order: 4, title: "Deployment pipelines to Vercel", type: "Practical Assignment", duration: "1 hr" }
              ].map((item) => (
                <div key={item.order} className="flex items-center justify-between p-4 border rounded-xl bg-white hover:bg-slate-50 transition">
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-slate-400">0{item.order}</span>
                    <div>
                      <h4 className="font-semibold text-slate-900">{item.title}</h4>
                      <p className="text-xs text-slate-500">{item.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-slate-500 text-sm">
                    <Clock className="h-4 w-4" /> {item.duration}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-xl p-6 shadow-sm space-y-6 h-fit">
          <div className="h-48 bg-slate-100 rounded-lg flex flex-col items-center justify-center border text-slate-500">
            <Video className="h-10 w-10 mb-2" />
            <span className="text-xs">Syllabus overview video</span>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-extrabold text-slate-900">$99.00</div>
            <div className="text-sm text-emerald-600 font-semibold">Immediate lifetime access</div>
          </div>
          <div className="space-y-2">
            <Link href={`/courses/${currentId}/lessons/1`} className="w-full block text-center py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition text-sm">
              Enroll and Learn
            </Link>
            <Link href="/forum" className="w-full block text-center py-3 border hover:bg-slate-50 text-slate-700 font-bold rounded-lg transition text-sm">
              Browse Course Forums
            </Link>
          </div>
          <div className="text-xs text-slate-500 text-center">
            30-Day Money-Back Guarantee
          </div>
        </div>
      </div>
    </div>
  );
}
