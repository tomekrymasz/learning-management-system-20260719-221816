import React from "react";
import Link from "next/link";
import { ArrowLeft, Bell, Star, MessageSquare, AlertCircle } from "lucide-react";

export default function NotificationsPage() {
  const alerts = [
    { title: "Project Graded Successfully", msg: "Emma Watson scored 95/100 on CSS Layout Basics.", time: "2 hrs ago", type: "star" },
    { title: "New Reply in Forums", msg: "Dr. Angela Yu commented on your layout question.", time: "4 hrs ago", type: "msg" },
    { title: "Platform Maintenance scheduled", msg: "EduStream database backup window starts tomorrow.", time: "1 day ago", type: "alert" }
  ];

  return (
    <div className="container py-8 flex-1 max-w-2xl">
      <Link href="/dashboard/student" className="flex items-center gap-1 text-slate-500 hover:text-indigo-600 text-sm font-semibold mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to Student Dashboard
      </Link>

      <div className="bg-white border rounded-xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Bell className="h-6 w-6 text-indigo-600" /> Update Notification Feed
          </h1>
          <button className="text-xs text-indigo-600 hover:underline font-semibold">Mark all read</button>
        </div>

        <div className="space-y-4">
          {alerts.map((a, idx) => (
            <div key={idx} className="flex gap-4 p-4 hover:bg-slate-50 border rounded-xl transition">
              <div className="shrink-0 pt-0.5">
                {a.type === "star" && <span className="p-2 bg-amber-50 text-amber-500 block rounded-lg"><Star className="h-5 w-5" /></span>}
                {a.type === "msg" && <span className="p-2 bg-indigo-50 text-indigo-500 block rounded-lg"><MessageSquare className="h-5 w-5" /></span>}
                {a.type === "alert" && <span className="p-2 bg-rose-50 text-rose-500 block rounded-lg"><AlertCircle className="h-5 w-5" /></span>}
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-slate-900 leading-snug">{a.title}</h4>
                <p className="text-sm text-slate-600">{a.msg}</p>
                <div className="text-xs text-slate-400 font-medium pt-1">{a.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
