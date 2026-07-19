import React from "react";
import { Send, User as UserIcon } from "lucide-react";

export default function MessagesPage() {
  const conversations = [
    { name: "Dr. Angela Yu", role: "Course Instructor", active: true },
    { name: "Daniel R.", role: "Lead Peer Evaluator", active: false }
  ];

  return (
    <div className="container py-8 flex-1 flex flex-col min-h-[70vh]">
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold text-slate-900">Direct Messages</h1>
        <p className="text-slate-500 text-sm">Coordinate projects and ask clarifying syllabus questions directly.</p>
      </div>

      <div className="flex-1 border rounded-xl bg-white overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-3">
        <div className="border-r bg-slate-50/50 p-4 space-y-3">
          <h3 className="font-bold text-slate-900 mb-3">Chats</h3>
          {conversations.map((c, i) => (
            <div key={i} className={`p-3 rounded-lg flex items-center gap-3 cursor-pointer border ${c.active ? 'bg-indigo-50 border-indigo-200' : 'hover:bg-slate-100 border-transparent'}`}>
              <div className="p-2 bg-slate-200 rounded-full"><UserIcon className="h-5 w-5" /></div>
              <div>
                <h4 className="font-semibold text-sm">{c.name}</h4>
                <p className="text-xs text-slate-500">{c.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="col-span-2 flex flex-col justify-between p-6">
          <div className="flex-1 space-y-4 overflow-y-auto mb-6 pr-2">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-slate-100 rounded-full"><UserIcon className="h-4 w-4" /></div>
              <div className="bg-slate-100 p-3 rounded-lg text-sm max-w-md">
                Hello Alex! I reviewed your project submission. Ensure you add robust validation layers to your schema structures.
              </div>
            </div>
            <div className="flex items-start gap-3 justify-end">
              <div className="bg-indigo-600 text-white p-3 rounded-lg text-sm max-w-md">
                Awesome, thank you Dr. Angela! I am rewriting database parameters with zod constraints and deploying to production immediately.
              </div>
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-full"><UserIcon className="h-4 w-4" /></div>
            </div>
          </div>

          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="Send message securely..." 
              className="flex-1 border px-4 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
            <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex items-center gap-1 text-sm font-semibold">
              <Send className="h-4 w-4" /> Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
