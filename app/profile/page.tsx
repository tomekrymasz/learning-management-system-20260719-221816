import React from "react";
import { User, Mail, Shield, Award } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="container py-8 flex-1 max-w-2xl">
      <div className="bg-white border rounded-xl p-8 shadow-sm space-y-8">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="w-24 h-24 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center border-4 border-white shadow-md">
            <User className="h-12 w-12" />
          </div>
          <div className="text-center md:text-left space-y-1">
            <h1 className="text-3xl font-extrabold text-slate-900">Alex Learner</h1>
            <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Premium Scholar Account</p>
          </div>
        </div>

        <form className="space-y-4 border-t pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">First & Last Name</label>
              <input type="text" defaultValue="Alex Learner" className="w-full px-3 py-2 border rounded-md text-sm bg-slate-50 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Email Coordinates</label>
              <input type="email" defaultValue="alex@edustream.com" className="w-full px-3 py-2 border rounded-md text-sm bg-slate-50 focus:outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Academic Bio</label>
            <textarea rows={3} defaultValue="Pragmatic software engineer interested in performance optimizations, layout rendering APIs, and database composite parameters." className="w-full px-3 py-2 border rounded-md text-sm bg-slate-50 focus:outline-none"></textarea>
          </div>
        </form>

        <div className="border-t pt-6 space-y-4">
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-1.5"><Shield className="h-5 w-5 text-indigo-600" /> Account Settings</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm">
              <div>
                <div className="font-semibold text-slate-900">Multi-Factor Passcodes</div>
                <div className="text-xs text-slate-500">Secure validation via Google Authenticator.</div>
              </div>
              <button className="px-3 py-1.5 border rounded text-xs font-bold hover:bg-slate-50">Enable MFA</button>
            </div>
            <div className="flex justify-between items-center text-sm">
              <div>
                <div className="font-semibold text-slate-900">Registered Passkey Tokens</div>
                <div className="text-xs text-slate-500">Cryptographically signed device identities.</div>
              </div>
              <button className="px-3 py-1.5 border rounded text-xs font-bold hover:bg-slate-50">Add Key</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
