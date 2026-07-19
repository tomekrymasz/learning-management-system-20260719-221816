import React from "react";
import Link from "next/link";
import { BookOpen, Star, Search, Filter } from "lucide-react";

export default function CourseCatalog() {
  const mockCourses = [
    { id: "1", title: "Full Stack Web Development with Next.js", students: 1204, rating: 4.8, price: "$99" },
    { id: "2", title: "Advanced Data Structures & Algorithms", students: 432, rating: 4.9, price: "Free" },
    { id: "3", title: "Product Management Foundations", students: 671, rating: 4.6, price: "$49" },
    { id: "4", title: "Mastering TypeScript and Advanced Types", students: 890, rating: 4.7, price: "$29" },
    { id: "5", title: "System Design for Scale: Architecture", students: 1102, rating: 4.9, price: "$149" },
    { id: "6", title: "Artificial Intelligence Foundations", students: 2013, rating: 4.5, price: "Free" }
  ];

  return (
    <div className="container py-8 flex-1">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">Explore Premium Course Catalog</h1>
        <p className="text-slate-500">Accelerate your technical mastery through deep dive curriculums.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search programming, design, system architecture..." 
            className="w-full pl-10 pr-4 py-2 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600 text-sm"
          />
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border rounded-lg bg-white flex items-center gap-2 text-sm font-semibold hover:bg-slate-50">
            <Filter className="h-4 w-4" /> Filters
          </button>
          <select className="px-4 py-2 border rounded-lg bg-white text-sm font-semibold">
            <option>Trending Courses</option>
            <option>Highest Rated</option>
            <option>Price: Low to High</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockCourses.map((c) => (
          <div key={c.id} className="bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col justify-between">
            <div>
              <div className="h-40 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold p-4 text-center">
                {c.title}
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg mb-2 text-slate-900 leading-tight">{c.title}</h3>
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                  <span className="flex items-center gap-1"><BookOpen className="h-4 w-4" /> {c.students} Students</span>
                  <span className="flex items-center gap-1 text-amber-500"><Star className="h-4 w-4 fill-amber-500" /> {c.rating}</span>
                </div>
              </div>
            </div>
            <div className="px-5 pb-5 pt-0 border-t flex justify-between items-center bg-slate-50/50 mt-4">
              <span className="text-lg font-extrabold text-slate-900 mt-3">{c.price}</span>
              <Link href={`/courses/${c.id}`} className="mt-3 px-3 py-1.5 bg-indigo-600 text-white rounded text-xs font-semibold hover:bg-indigo-700 transition">
                View Syllabus
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
