'use client';

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Trophy, ArrowLeft, RefreshCw } from "lucide-react";

export default function QuizPage({ params }: { params: { id: string; quizId: string } }) {
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const quizTitle = "App Router Layout & Nested States Quiz";
  const question = "Which configuration file handles localized routing in layouts without modifying URL paths?";
  const choices = [
    { key: "a", value: "(folder-name) parentheses group routing" },
    { key: "b", value: "[folder-name] dynamic layout slug parameters" },
    { key: "c", value: "layout-metadata routing engine configuration" }
  ];

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    if (selectedAnswer === "a") {
      setScore(100);
    } else {
      setScore(0);
    }
    setSubmitted(true);
  };

  return (
    <div className="container py-8 flex-1 max-w-2xl">
      <Link href={`/courses/${params.id}`} className="flex items-center gap-1 text-slate-500 hover:text-indigo-600 text-sm font-semibold mb-6">
        <ArrowLeft className="h-4 w-4" /> Exit Quiz
      </Link>

      <div className="bg-white border rounded-xl p-8 shadow-sm">
        <div className="mb-6">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Lesson 2 Knowledge Check</span>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">{quizTitle}</h1>
        </div>

        {!submitted ? (
          <div className="space-y-6">
            <p className="text-slate-800 font-semibold">{question}</p>
            <div className="space-y-2">
              {choices.map((c) => (
                <button
                  key={c.key}
                  onClick={() => setSelectedAnswer(c.key)}
                  className={`w-full text-left p-4 border rounded-lg text-sm transition font-medium ${selectedAnswer === c.key ? 'border-indigo-600 bg-indigo-50 text-indigo-900' : 'hover:bg-slate-50'}`}
                >
                  <span className="inline-block uppercase bg-slate-100 border text-slate-700 font-bold w-6 h-6 text-center rounded-full mr-3 text-xs leading-5">
                    {c.key}
                  </span>
                  {c.value}
                </button>
              ))}
            </div>
            <Button onClick={handleSubmit} disabled={!selectedAnswer} className="w-full bg-indigo-600 text-white">
              Submit Answer
            </Button>
          </div>
        ) : (
          <div className="text-center space-y-6">
            <div className="p-4 bg-indigo-50 text-indigo-600 rounded-full w-20 h-20 mx-auto flex items-center justify-center">
              <Trophy className="h-10 w-10" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Quiz Complete!</h2>
              <p className="text-slate-500 text-sm mt-1">Your response is safely recorded.</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg text-lg font-bold text-slate-900">
              Score: <span className={score === 100 ? "text-emerald-600" : "text-red-500"}>{score}%</span>
            </div>
            <p className="text-sm text-slate-500">
              {score === 100 ? "Excellent job! You have fully mastered layout parameters." : "Review standard parenthesized routing rules and retry."}
            </p>
            <div className="flex gap-3 justify-center">
              <Button variant="outline" onClick={() => { setSubmitted(false); setSelectedAnswer(""); }} className="flex items-center gap-1">
                <RefreshCw className="h-4 w-4" /> Retry
              </Button>
              <Link href={`/courses/${params.id}`} className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-semibold hover:bg-indigo-700">
                Continue Syllabus
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
