import React from "react";
import Link from "next/link";
import { ArrowLeft, Trophy, CheckCircle } from "lucide-react";

export default function ProgressPage() {
  const phases = [
    { name: "Frontend Development Mechanics", score: "94%", completed: true },
    { name: "Databases, Schema Migration & APIs", score: "90%", completed: true },
    { name: "Production Architectures & Security", score: "Pending", completed: false }
  ];

  return (
    <div className="container py-8 flex-1 max-w-2xl">
      <Link href="/dashboard/student" className="flex items-center gap-1 text-slate-500 hover:text-indigo-600 text-sm font-semibold mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to Student Dashboard
      </Link>

      <div className="bg-white border rounded-xl p-8 shadow-sm space-y-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Learning Track Progress</h1>
          <p className="text-slate-500 mt-1 text-sm">Current track: Premium Full Stack Engineering</p>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center text-sm">
            <span className="font-semibold">Track Completion Status</span>
            <span className="font-bold text-indigo-600">66%</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-3">
            <div className="bg-indigo-600 h-3 rounded-full" style={{ width: "66%" }}></div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-semibold text-slate-900">Milestone Checkpoints</h3>
          <div className="space-y-3">
            {phases.map((p, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-xl bg-slate-50">
                <div className="flex items-center gap-3">
                  <CheckCircle className={`h-5 w-5 ${p.completed ? "text-indigo-600" : "text-slate-300"}`} />
                  <div>
                    <h4 className="font-semibold text-sm">{p.name}</h4>
                    <span className="text-xs text-slate-500">{p.completed ? "Acquired Grade: " + p.score : "In-Progress"}</span>
                  </div>
                </div>
                {p.completed && (
                  <span className="text-xs font-bold text-indigo-600 uppercase bg-indigo-50 px-2 py-0.5 rounded">
                    Passed
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="border-t pt-6 flex items-center justify-between">
          <div>
            <h4 className="font-bold text-slate-900">Certificate Status</h4>
            <p className="text-xs text-slate-500">Unlocked upon track completion.</p>
          </div>
          <Link href="/certificates/1" className="px-4 py-2 bg-indigo-600 text-white rounded text-xs font-semibold hover:bg-indigo-700 flex items-center gap-1.5">
            <Trophy className="h-4 w-4" /> View Certificate
          </Link>
        </div>
      </div>
    </div>
  );
}
