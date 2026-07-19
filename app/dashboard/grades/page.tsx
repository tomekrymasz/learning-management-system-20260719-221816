import React from "react";
import Link from "next/link";
import { ArrowLeft, Table, FileSpreadsheet } from "lucide-react";

export default function GradebookPage() {
  const mockGrades = [
    { title: "CSS Flexbox and Grid Lab", type: "Assignment", weight: "25%", score: "92%", feedback: "Outstanding layout structure." },
    { title: "RSC Concepts Knowledge Quiz", type: "Quiz", weight: "15%", score: "100%", feedback: "Perfect score!" },
    { title: "Midterm Architectural Exam", type: "Exam", weight: "30%", score: "88%", feedback: "Excellent performance overall." },
    { title: "Production LMS Monorepo", type: "Capstone", weight: "30%", score: "Pending", feedback: "Under peer evaluation." }
  ];

  return (
    <div className="container py-8 flex-1">
      <Link href="/dashboard/student" className="flex items-center gap-1 text-slate-500 hover:text-indigo-600 text-sm font-semibold mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to Student Dashboard
      </Link>

      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Gradebook Profile</h1>
          <p className="text-slate-500 text-sm">Official learning record history and grading transcripts.</p>
        </div>
        <button className="px-4 py-2 border rounded-md bg-white hover:bg-slate-50 text-xs font-semibold flex items-center gap-1.5">
          <FileSpreadsheet className="h-4 w-4" /> Download PDF Transcript
        </button>
      </div>

      <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b text-slate-500 font-semibold text-xs uppercase tracking-wider">
              <th className="p-4">Evaluated Module Name</th>
              <th className="p-4">Category</th>
              <th className="p-4 text-center">Relative Weight</th>
              <th className="p-4 text-center">Score Grade</th>
              <th className="p-4">Instructor Feedback</th>
            </tr>
          </thead>
          <tbody className="divide-y text-sm">
            {mockGrades.map((grade, idx) => (
              <tr key={idx} className="hover:bg-slate-50/50">
                <td className="p-4 font-semibold text-slate-900">{grade.title}</td>
                <td className="p-4 text-slate-500">{grade.type}</td>
                <td className="p-4 text-center text-slate-600 font-medium">{grade.weight}</td>
                <td className="p-4 text-center font-bold">
                  <span className={grade.score === "Pending" ? "text-slate-400 font-semibold text-xs bg-slate-100 px-2 py-0.5 rounded" : "text-indigo-600"}>
                    {grade.score}
                  </span>
                </td>
                <td className="p-4 text-slate-500 text-xs italic">{grade.feedback}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
