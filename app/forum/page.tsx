import React from "react";
import Link from "next/link";
import { MessageSquare, Heart, Bookmark, Filter } from "lucide-react";

export default function ForumPage() {
  const posts = [
    { id: "1", title: "Why are my Server Actions throwing authentication timeouts?", author: "Sarah Jenkins", replies: 14, likes: 28, category: "NextAuth" },
    { id: "2", title: "Best Practices modeling Prisma composite schema IDs", author: "Dr. Angela Yu", replies: 8, likes: 19, category: "Prisma Schema" },
    { id: "3", title: "Tailwind 4.0 CSS dynamic responsive properties optimization", author: "Daniel R.", replies: 3, likes: 7, category: "Styling" }
  ];

  return (
    <div className="container py-8 flex-1">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Peer Discussion Forum</h1>
          <p className="text-slate-500">Ask questions, share advice, and explore technical troubleshooting solutions.</p>
        </div>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 text-sm font-semibold">
          Ask Question
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-4">
          <div className="flex justify-between items-center border-b pb-4">
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-indigo-600 text-white text-xs font-semibold rounded-full">All Discussions</button>
              <button className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-full">Popular</button>
            </div>
            <button className="text-slate-500 text-xs font-semibold flex items-center gap-1">
              <Filter className="h-3 w-3" /> Sorting Filter
            </button>
          </div>

          <div className="space-y-3">
            {posts.map((p) => (
              <div key={p.id} className="bg-white border rounded-xl p-5 shadow-sm hover:border-slate-300 transition">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">{p.category}</span>
                  <span className="text-xs text-slate-500">Posted by {p.author}</span>
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-4 hover:text-indigo-600 transition">
                  <Link href={`/forum/${p.id}`}>{p.title}</Link>
                </h3>
                <div className="flex items-center justify-between text-xs text-slate-500 border-t pt-3">
                  <div className="flex gap-4">
                    <span className="flex items-center gap-1"><MessageSquare className="h-4 w-4" /> {p.replies} replies</span>
                    <span className="flex items-center gap-1"><Heart className="h-4 w-4" /> {p.likes} likes</span>
                  </div>
                  <button className="hover:text-indigo-600"><Bookmark className="h-4 w-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white border rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900">Popular Categories</h3>
            <div className="space-y-2 text-sm">
              <button className="flex justify-between w-full text-slate-600 hover:text-indigo-600">
                <span>#NextAuth Integration</span>
                <span className="font-bold text-xs bg-slate-100 px-1.5 py-0.5 rounded">42</span>
              </button>
              <button className="flex justify-between w-full text-slate-600 hover:text-indigo-600">
                <span>#Prisma Schema Migration</span>
                <span className="font-bold text-xs bg-slate-100 px-1.5 py-0.5 rounded">28</span>
              </button>
              <button className="flex justify-between w-full text-slate-600 hover:text-indigo-600">
                <span>#Tailwind CSS Layouts</span>
                <span className="font-bold text-xs bg-slate-100 px-1.5 py-0.5 rounded">17</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
