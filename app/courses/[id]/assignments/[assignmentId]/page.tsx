'use client';

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Upload, CheckCircle } from "lucide-react";

export default function AssignmentPage({ params }: { params: { id: string; assignmentId: string } }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
    }, 1500);
  };

  return (
    <div className="container py-8 flex-1 max-w-2xl">
      <Link href={`/courses/${params.id}`} className="flex items-center gap-1 text-slate-500 hover:text-indigo-600 text-sm font-semibold mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to Syllabus
      </Link>

      <div className="bg-white border rounded-xl p-8 shadow-sm space-y-6">
        <div>
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Module 1 Submission</span>
          <h1 className="text-3xl font-extrabold text-slate-900 mt-1">CSS Flexbox and Responsive Design Lab</h1>
          <p className="text-sm text-slate-500 mt-1">Due: July 30, 2026</p>
        </div>

        <div className="prose text-sm text-slate-600 border-t pt-4">
          <p>
            Complete the layouts using Tailwind grid rules. Verify that viewports support dynamic structures starting at 320px up to 1440px wide templates.
          </p>
        </div>

        {!success ? (
          <div className="space-y-4 border-t pt-6">
            <h3 className="font-bold text-slate-900 text-lg">Upload Files</h3>
            <div className="border-2 border-dashed border-slate-200 rounded-lg p-8 flex flex-col items-center justify-center">
              <Upload className="h-8 w-8 text-slate-400 mb-2 animate-bounce" />
              <p className="text-sm text-slate-600 font-medium mb-1">Drag and drop your project ZIP/PDF</p>
              <p className="text-xs text-slate-400 mb-4">Supported formats: ZIP, PDF, GZ (Max 50MB)</p>
              <input type="file" id="file" className="hidden" />
              <label htmlFor="file" className="px-4 py-2 border rounded text-xs hover:bg-slate-50 font-bold cursor-pointer">
                Select File
              </label>
            </div>
            <Button onClick={handleSubmit} disabled={isSubmitting} className="w-full bg-indigo-600 text-white">
              {isSubmitting ? "Uploading work..." : "Submit Project"}
            </Button>
          </div>
        ) : (
          <div className="border-t pt-6 text-center space-y-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-full w-14 h-14 mx-auto flex items-center justify-center">
              <CheckCircle className="h-8 w-8" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Project Received Successfully!</h3>
              <p className="text-xs text-slate-500 mt-1">An instructor will grade your project shortly.</p>
            </div>
            <Link href="/dashboard/student" className="inline-block px-4 py-2 bg-indigo-600 text-white rounded text-sm font-semibold hover:bg-indigo-700">
              Return to Student Dashboard
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
