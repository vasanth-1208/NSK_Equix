import React, { useState } from 'react';
import { FileSpreadsheet, Download, Printer, FileText, CheckCircle } from 'lucide-react';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import type { Student, Course } from '../types';

interface ReportsProps {
  students: Student[];
  courses: Course[];
}

export const Reports: React.FC<ReportsProps> = ({ students }) => {
  const [exportMessage, setExportMessage] = useState<string | null>(null);

  const handleExportCSV = () => {
    const data = students.map(s => ({
      Register_Number: s.registerNumber,
      Name: s.name,
      Email: s.email,
      Completion_Pct: s.completionPercentage,
      Avg_Score: s.averageScore,
      Streak_Days: s.learningStreakDays
    }));

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Student_Report");
    XLSX.writeFile(wb, "EquiX_Student_Performance_Report.xlsx");

    setExportMessage("Excel & CSV exported successfully!");
    setTimeout(() => setExportMessage(null), 3000);
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("EquiX Educational Platform - Administrator Performance Report", 14, 20);
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 28);
    doc.text(`Total Students Evaluated: ${students.length}`, 14, 36);

    let y = 48;
    students.forEach((s, idx) => {
      doc.text(`${idx + 1}. ${s.name} (${s.registerNumber}): Score ${s.averageScore}%`, 14, y);
      y += 8;
    });

    doc.save("EquiX_Administrator_Report.pdf");
    setExportMessage("PDF Document generated successfully!");
    setTimeout(() => setExportMessage(null), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-12 print:p-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <FileSpreadsheet className="w-6 h-6 text-[#2563EB]" /> EquiX Reports & Export
          </h1>
          <p className="text-[#374151] text-xs sm:text-sm mt-0.5">
            Generate formal student, course, and Administrator performance reports with instant CSV, Excel, PDF export, or Print mode.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 rounded-[12.5px] bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 border border-slate-200 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-[#2563EB]" /> Export Excel / CSV
          </button>
          <button
            onClick={handleExportPDF}
            className="px-4 py-2 rounded-[12.5px] bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 border border-slate-200 transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-sky-600" /> Export PDF
          </button>
          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-[12.5px] bg-[#2563EB] text-white font-bold text-xs flex items-center gap-1.5 shadow-sm hover:bg-blue-700 transition-colors"
          >
            <Printer className="w-3.5 h-3.5" /> Print Layout
          </button>
        </div>
      </div>

      {exportMessage && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs rounded-[12.5px] flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-600" /> {exportMessage}
        </div>
      )}

      <div className="p-8 rounded-[12.5px] white-card space-y-6 print:border-none print:shadow-none bg-white border border-slate-200">
        <div className="border-b border-slate-200 pb-4 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">EquiX Assessment Performance Report</h2>
            <p className="text-xs text-slate-600">Administrator: Balakumar • Academic Term 2026</p>
          </div>
          <span className="px-3 py-1 bg-blue-50 text-[#2563EB] text-xs font-bold rounded-full border border-blue-200">
            Official Record
          </span>
        </div>

        <table className="w-full text-left text-xs text-slate-700">
          <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200">
            <tr>
              <th className="p-3">Register Number</th>
              <th className="p-3">Student Name</th>
              <th className="p-3">Completion %</th>
              <th className="p-3">Average Score</th>
              <th className="p-3">Streak</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {students.map((s) => (
              <tr key={s.id}>
                <td className="p-3 font-mono font-bold text-[#2563EB]">{s.registerNumber}</td>
                <td className="p-3 font-bold text-slate-900">{s.name}</td>
                <td className="p-3">{s.completionPercentage}%</td>
                <td className="p-3 font-bold text-emerald-600">{s.averageScore}%</td>
                <td className="p-3 font-semibold">{s.learningStreakDays} Days</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};



