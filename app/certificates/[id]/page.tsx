import React from "react";
import Link from "next/link";
import { Award, ArrowLeft, Shield, Download } from "lucide-react";

export default function CertificatePage({ params }: { params: { id: string } }) {
  return (
    <div className="container py-8 flex-1 max-w-3xl">
      <Link href="/dashboard/student" className="flex items-center gap-1 text-slate-500 hover:text-indigo-600 text-sm font-semibold mb-6">
        <ArrowLeft className="h-4 w-4" /> Exit Verification
      </Link>

      <div className="bg-white border-8 border-indigo-50 rounded-2xl p-12 text-center space-y-8 shadow-sm relative">
        <div className="absolute top-4 right-4 text-xs text-slate-400 font-mono">
          Ref ID: EST-2026-6184
        </div>

        <div className="mx-auto bg-indigo-50 text-indigo-600 p-4 rounded-full w-20 h-20 flex items-center justify-center">
          <Award className="h-12 w-12" />
        </div>

        <div className="space-y-4">
          <h2 className="text-indigo-600 font-semibold uppercase tracking-wider text-sm font-mono">Certificate of Mastery</h2>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight font-serif">Alex Learner</h1>
          <p className="text-slate-500 max-w-md mx-auto text-sm leading-relaxed">
            has successfully completed all requirements, active assessments, and capstone labs for the track
          </p>
          <h3 className="text-2xl font-bold text-indigo-800 italic">Full Stack Engineering with Next.js 14</h3>
        </div>

        <div className="flex justify-around items-center border-t border-b py-6 max-w-md mx-auto text-xs text-slate-500">
          <div>
            <div className="font-semibold text-slate-900">Dr. Angela Yu</div>
            <div>Course Director</div>
          </div>
          <div>
            <div className="font-semibold text-slate-900">July 19, 2026</div>
            <div>Issue Date</div>
          </div>
        </div>

        <div className="flex justify-center gap-4 pt-4">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded text-xs font-semibold hover:bg-indigo-700 flex items-center gap-1.5">
            <Download className="h-4 w-4" /> Download PDF copy
          </button>
          <div className="px-4 py-2 border rounded text-xs text-slate-600 font-semibold flex items-center gap-1.5 bg-slate-50">
            <Shield className="h-4 w-4 text-emerald-500" /> SECURE AUTHENTICATED TRANSCRIPT
          </div>
        </div>
      </div>
    </div>
  );
}
