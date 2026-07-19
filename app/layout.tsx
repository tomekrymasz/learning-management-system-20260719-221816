import "@/app/globals.css";
import React from "react";
import Link from "next/link";
import { GraduationCap, Bell, User as UserIcon } from "lucide-react";

export const metadata = {
  title: "EduStream - High Fidelity Learning Management System",
  description: "Next-generation production grade portal for instructors and learners.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
          <div className="container flex h-14 items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-bold text-primary text-lg">
              <GraduationCap className="h-6 w-6 text-indigo-600" />
              <span>EduStream</span>
            </Link>
            <nav className="flex items-center gap-6 text-sm font-medium">
              <Link href="/courses" className="transition-colors hover:text-primary">Catalog</Link>
              <Link href="/dashboard/student" className="transition-colors hover:text-primary">Dashboard</Link>
              <Link href="/forum" className="transition-colors hover:text-primary">Discussions</Link>
              <Link href="/calendar" className="transition-colors hover:text-primary">Calendar</Link>
            </nav>
            <div className="flex items-center gap-4">
              <Link href="/notifications" className="relative p-2 text-slate-600 hover:text-primary">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-indigo-600 ring-2 ring-white"></span>
              </Link>
              <Link href="/profile" className="p-2 text-slate-600 hover:text-primary">
                <UserIcon className="h-5 w-5" />
              </Link>
              <Link href="/login" className="text-sm font-medium text-slate-700 hover:text-indigo-600">
                Log In
              </Link>
            </div>
          </div>
        </header>
        <main className="flex-1 flex flex-col">{children}</main>
        <footer className="border-t bg-slate-100 py-6">
          <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-slate-500">
              © 2026 EduStream Inc. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm text-slate-500">
              <Link href="/billing" className="hover:underline">Billing</Link>
              <Link href="/dashboard/admin" className="hover:underline">Admin</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
