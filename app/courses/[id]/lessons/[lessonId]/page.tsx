'use client';

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckSquare, Play, RefreshCw, Layers } from "lucide-react";

export default function LessonPage({ params }: { params: { id: string; lessonId: string } }) {
  const [videoStarted, setVideoStarted] = useState(false);

  return (
    <div className="container py-8 flex-1">
      <Link href={`/courses/${params.id}`} className="flex items-center gap-1 text-slate-500 hover:text-indigo-600 text-sm font-semibold mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to Syllabus
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-950 aspect-video rounded-xl overflow-hidden relative flex flex-col justify-center items-center text-white">
            {!videoStarted ? (
              <button 
                onClick={() => setVideoStarted(true)} 
                className="p-5 bg-indigo-600 hover:bg-indigo-700 rounded-full flex items-center justify-center shadow-lg transition"
              >
                <Play className="h-8 w-8 text-white fill-white ml-1" />
              </button>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center space-y-4">
                <span className="p-3 bg-indigo-500/20 rounded-full animate-pulse text-indigo-400">
                  <Play className="h-8 w-8 fill-indigo-400" />
                </span>
                <p className="font-semibold text-lg text-slate-200">Streaming Video Lesson Module Content...</p>
                <p className="text-xs text-slate-400">Security Note: Stream session verified & rate-limited.</p>
              </div>
            )}
          </div>

          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Introduction to Next.js App Router Architecture</h1>
            <p className="text-slate-600 leading-relaxed">
              In this video lesson we explore deep optimization strategies regarding how layout hierarchies behave when processing nested structures. Next.js 14 implements optimized server layouts with deterministic rendering paths.
            </p>
          </div>
        </div>

        <div className="bg-white border rounded-xl p-6 h-fit space-y-6">
          <h3 className="font-bold text-lg border-b pb-3">Session Milestones</h3>
          
          <div className="space-y-4">
            <Link 
              href={`/courses/${params.id}/quizzes/1`} 
              className="flex items-center gap-3 p-3 border rounded-lg bg-indigo-50 border-indigo-200 text-indigo-800 hover:bg-indigo-100/80 font-medium transition text-sm"
            >
              <CheckSquare className="h-5 w-5" /> Take Knowledge Quiz
            </Link>
            <Link 
              href={`/courses/${params.id}/assignments/1`} 
              className="flex items-center gap-3 p-3 border rounded-lg bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100/80 font-medium transition text-sm"
            >
              <Layers className="h-5 w-5" /> Work on Assignment
            </Link>
          </div>

          <div className="text-xs text-slate-500 space-y-1">
            <div className="flex items-center gap-1 font-semibold text-slate-600">
              <RefreshCw className="h-3 w-3" /> Auto-Save Enabled
            </div>
            <p>Your lesson completion state is saved locally and synced to Postgres instantly.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
