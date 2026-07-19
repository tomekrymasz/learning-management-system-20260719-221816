import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShieldCheck, BookOpen, Users, Trophy } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center w-full min-h-[80vh]">
      <section className="py-20 text-center space-y-6 max-w-4xl px-4">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          Empowering learners globally with premium education.
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          EduStream delivers industry-standard courses, interactive quizzes, direct mentorship, and accredited certifications to boost your professional career.
        </p>
        <div className="flex justify-center gap-4">
          <Button asChild size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold">
            <Link href="/signup">Get Started For Free</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link href="/courses">Browse Catalog</Link>
          </Button>
        </div>
      </section>

      <section className="container py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm border border-slate-100 text-center">
          <BookOpen className="h-10 w-10 text-indigo-600 mb-4" />
          <h3 className="font-semibold text-lg mb-2">High Quality Courses</h3>
          <p className="text-sm text-slate-500">Interactive curriculum built by tier-1 educators and industry pioneers.</p>
        </div>
        <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm border border-slate-100 text-center">
          <Users className="h-10 w-10 text-purple-600 mb-4" />
          <h3 className="font-semibold text-lg mb-2">Vibrant Forums</h3>
          <p className="text-sm text-slate-500">Connect with peers globally and share knowledge in peer-reviewed groups.</p>
        </div>
        <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm border border-slate-100 text-center">
          <Trophy className="h-10 w-10 text-pink-600 mb-4" />
          <h3 className="font-semibold text-lg mb-2">Verified Certificates</h3>
          <p className="text-sm text-slate-500">Obtain valid, secure, shareable credentials post course completion.</p>
        </div>
        <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm border border-slate-100 text-center">
          <ShieldCheck className="h-10 w-10 text-emerald-600 mb-4" />
          <h3 className="font-semibold text-lg mb-2">LMS Security Standards</h3>
          <p className="text-sm text-slate-500">Built using modern secure pipelines ensuring strict privacy parameters.</p>
        </div>
      </section>
    </div>
  );
}
