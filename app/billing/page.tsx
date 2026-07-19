import React from "react";
import { Check, Shield, FileText } from "lucide-react";

export default function BillingPage() {
  const plans = [
    { name: "Monthly Learner", price: "$29", desc: "Acquire standard knowledge on a flexible subscription basis." },
    { name: "Global Masterclass", price: "$99", desc: "Unlock certified professional tracks with capstones and live tutor code audits.", active: true }
  ];

  return (
    <div className="container py-8 flex-1 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900">Manage Billing & Subscriptions</h1>
        <p className="text-slate-500 text-sm">Review purchase invoice receipts, renew packages, and update default stripe cards.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {plans.map((p, idx) => (
          <div key={idx} className={`bg-white border rounded-xl p-8 shadow-sm flex flex-col justify-between relative ${p.active ? 'border-2 border-indigo-600' : ''}`}>
            {p.active && <span className="absolute -top-3 left-4 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">Active Plan</span>}
            <div>
              <h3 className="font-bold text-xl text-slate-900">{p.name}</h3>
              <p className="text-sm text-slate-500 mt-2 leading-relaxed">{p.desc}</p>
              <div className="text-4xl font-extrabold text-slate-900 my-6">{p.price} <span className="text-sm text-slate-500 font-normal">/ month</span></div>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> High definition video streaming</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> Secure authenticated certificates</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> Instructor peer evaluation</li>
              </ul>
            </div>
            <button className={`w-full mt-8 py-2.5 rounded-lg text-sm font-bold transition ${p.active ? 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}>
              {p.active ? "Update Card Details" : "Upgrade Plan"}
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white border rounded-xl p-6 shadow-sm space-y-4">
        <h3 className="font-bold text-slate-900 flex items-center gap-1.5"><FileText className="h-5 w-5" /> Invoicing History</h3>
        <div className="divide-y text-sm">
          {[
            { id: "#INV-9241", date: "June 19, 2026", amount: "$99.00", status: "Paid" },
            { id: "#INV-8134", date: "May 19, 2026", amount: "$99.00", status: "Paid" }
          ].map((inv) => (
            <div key={inv.id} className="flex justify-between py-3">
              <div>
                <span className="font-semibold text-slate-900">{inv.id}</span>
                <span className="text-xs text-slate-400 block">{inv.date}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-bold text-slate-900">{inv.amount}</span>
                <span className="text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full">{inv.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
