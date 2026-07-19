import React from "react";
import { Calendar as CalendarIcon, Clock, Bell } from "lucide-react";

export default function CalendarPage() {
  const events = [
    { title: "Midterm Architectural Exam", course: "Data Structures & Algos", time: "10:00 AM - 11:30 AM", date: "July 24, 2026", type: "Exam" },
    { title: "CSS Grid Submission Deadline", course: "Full Stack Web Dev", time: "11:59 PM EST", date: "July 28, 2026", type: "Assignment" },
    { title: "Instructor Office Hours", course: "All Students Registered", time: "3:00 PM - 4:00 PM", date: "August 2, 2026", type: "Mentorship" }
  ];

  return (
    <div className="container py-8 flex-1">
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-2">
            <CalendarIcon className="h-8 w-8 text-indigo-600" /> Academic Calendar
          </h1>
          <p className="text-slate-500">Coordinate and balance course study sessions, live reviews, and assignment due dates.</p>
        </div>
        <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded hover:bg-indigo-700">
          Sync to Google Calendar
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white border rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg">July 2026</h3>
            <span className="text-xs text-slate-500">Timezone: UTC-7 (PDT)</span>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-slate-500 border-b pb-2 mb-2">
            <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
          </div>
          <div className="grid grid-cols-7 gap-2 text-center text-sm font-medium">
            {Array.from({ length: 31 }).map((_, index) => {
              const day = index + 1;
              const hasEvent = day === 24 || day === 28;
              return (
                <div key={index} className={`py-3 rounded relative ${hasEvent ? 'bg-indigo-50 border border-indigo-200 font-bold text-indigo-700' : 'hover:bg-slate-50 text-slate-600'}`}>
                  {day}
                  {hasEvent && <span className="absolute bottom-1 left-1/2 -translate-x-1/2 h-1.5 w-1.5 bg-indigo-600 rounded-full"></span>}
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white border rounded-xl p-6 shadow-sm space-y-6 h-fit">
          <h3 className="font-bold text-lg border-b pb-3 flex items-center gap-1.5">
            <Bell className="h-5 w-5 text-indigo-600" /> Upcoming Reminders
          </h3>

          <div className="space-y-4">
            {events.map((e, idx) => (
              <div key={idx} className="border-l-4 border-indigo-600 pl-3 space-y-1">
                <h4 className="font-semibold text-sm text-slate-900 leading-tight">{e.title}</h4>
                <p className="text-xs text-slate-500 font-semibold">{e.course}</p>
                <div className="flex items-center gap-1 text-xs text-slate-400 font-medium pt-1">
                  <Clock className="h-3.5 w-3.5" /> {e.date} | {e.time}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
