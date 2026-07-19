'use client';

import React, { useState } from "react";
import { ShieldAlert, Download, Upload, Server, Users, DollarSign } from "lucide-react";

export default function AdminDashboard() {
  const [importStatus, setImportStatus] = useState("");

  const handleCSVImport = () => {
    setImportStatus("Importing users...");
    setTimeout(() => {
      setImportStatus("Imported 124 users and enrolled in default courses!");
    }, 1500);
  };

  return (
    <div className="container py-8 flex-1">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <ShieldAlert className="h-8 w-8 text-indigo-600" /> Admin Core Panel
        </h1>
        <p className="text-slate-500">Platform telemetry, system configuration, database operations, and bulk administration.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white border rounded-xl p-5 shadow-sm">
          <div className="text-slate-500 text-sm mb-1 font-medium">Platform Health</div>
          <div className="text-2xl font-bold text-emerald-600 flex items-center gap-1">
            <Server className="h-5 w-5" /> Online
          </div>
        </div>
        <div className="bg-white border rounded-xl p-5 shadow-sm">
          <div className="text-slate-500 text-sm mb-1 font-medium">Total Registered Users</div>
          <div className="text-2xl font-bold text-slate-900 flex items-center gap-1">
            <Users className="h-5 w-5" /> 2,450
          </div>
        </div>
        <div className="bg-white border rounded-xl p-5 shadow-sm">
          <div className="text-slate-500 text-sm mb-1 font-medium">Monthly Revenue</div>
          <div className="text-2xl font-bold text-slate-900 flex items-center gap-1">
            <DollarSign className="h-5 w-5" /> $18,400
          </div>
        </div>
        <div className="bg-white border rounded-xl p-5 shadow-sm">
          <div className="text-slate-500 text-sm mb-1 font-medium">System Version</div>
          <div className="text-2xl font-bold text-indigo-600">v1.4.2</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white border rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-lg mb-2">Bulk Administrative Import</h3>
          <p className="text-sm text-slate-500 mb-4">
            Upload custom roster CSV structure containing: `email, name, role, defaultCourseCode`.
          </p>
          <div className="border-2 border-dashed border-slate-200 rounded-lg p-6 flex flex-col items-center justify-center">
            <Upload className="h-10 w-10 text-slate-400 mb-2" />
            <span className="text-xs text-slate-500 mb-4">Support formats: UTF-8 standard CSV</span>
            <button onClick={handleCSVImport} className="px-4 py-2 bg-indigo-600 text-white rounded text-sm font-semibold hover:bg-indigo-700 transition">
              Process Mock CSV Import
            </button>
            {importStatus && <p className="text-xs text-indigo-600 mt-2 font-medium">{importStatus}</p>}
          </div>
        </div>

        <div className="bg-white border rounded-xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-lg mb-2">Platform Exports</h3>
            <p className="text-sm text-slate-500 mb-4">
              Extract system catalogs, transaction histories, or enrollment lists formatted in structured standard JSON / CSV files.
            </p>
          </div>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 hover:bg-slate-100 border rounded-lg text-sm text-slate-700 font-medium">
              <span>Export Enrollment Telemetry</span>
              <Download className="h-4 w-4" />
            </button>
            <button className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 hover:bg-slate-100 border rounded-lg text-sm text-slate-700 font-medium">
              <span>Export Financial Reports</span>
              <Download className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
