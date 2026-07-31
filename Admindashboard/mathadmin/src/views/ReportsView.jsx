import React, { useEffect, useState } from 'react';
import { fetchReports, fetchStudents, fetchCourses, fetchFaculty } from '../api/client';
import { FileText, Download, FileSpreadsheet, FileCode, CheckCircle, RefreshCw, Sparkles } from 'lucide-react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import * as XLSX from 'xlsx';
import Papa from 'papaparse';

export default function ReportsView() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const [reportType, setReportType] = useState('Student Performance Report');
  const [format, setFormat] = useState('PDF');
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchReports()
      .then(res => {
        if (res.success) setReports(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleGenerateReport = async () => {
    setGenerating(true);

    let exportData = [];
    if (reportType.includes('Student')) {
      const res = await fetchStudents();
      exportData = (res.data || []).map(s => ({
        ID: s.student_id, Name: s.name, Email: s.email, Dept: s.department, Grade: s.grade, Score: `${s.average_score}%`, Completion: `${s.completion_percentage}%`, Status: s.status
      }));
    } else if (reportType.includes('Course')) {
      const res = await fetchCourses();
      exportData = (res.data || []).map(c => ({
        Code: c.course_code, Name: c.name, Grade: c.grade, Difficulty: c.difficulty, Enrolled: c.students_enrolled, Completion: `${c.completion_rate}%`
      }));
    } else {
      const res = await fetchFaculty();
      exportData = (res.data || []).map(f => ({
        ID: f.faculty_id, Name: f.name, Dept: f.department, Email: f.email, Courses: f.courses_assigned_count, Students: f.students_count
      }));
    }

    if (format === 'PDF') {
      const doc = new jsPDF();
      doc.text(`EquiX Mathematics Platform — ${reportType}`, 14, 15);
      doc.setFontSize(10);
      doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 22);

      const headers = [Object.keys(exportData[0] || {})];
      const rows = exportData.map(obj => Object.values(obj));

      doc.autoTable({
        head: headers,
        body: rows,
        startY: 28,
        theme: 'striped',
        headStyles: { fillColor: [37, 99, 235] }
      });
      doc.save(`equix_${reportType.toLowerCase().replace(/\s+/g, '_')}.pdf`);
    } else if (format === 'Excel') {
      const ws = XLSX.utils.json_to_sheet(exportData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Report");
      XLSX.writeFile(wb, `equix_${reportType.toLowerCase().replace(/\s+/g, '_')}.xlsx`);
    } else if (format === 'CSV') {
      const csv = Papa.unparse(exportData);
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.setAttribute('download', `equix_${reportType.toLowerCase().replace(/\s+/g, '_')}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    setGenerating(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="card-eq p-5">
        <h2 className="text-lg font-extrabold text-gray-900">Reports Generator & Exporter</h2>
        <p className="text-xs text-gray-500">Generate executive PDF, Excel spreadsheet, or raw CSV reports across all platform entities.</p>
      </div>

      {/* Generator Form */}
      <div className="card-eq p-6 bg-gradient-to-br from-blue-50/50 to-white">
        <h3 className="text-sm font-extrabold text-gray-900 mb-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-blue-600" /> Export Custom Executive Report
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Select Report Type</label>
            <select 
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-600 font-medium"
            >
              <option value="Student Performance Report">Student Performance Report</option>
              <option value="Faculty Course Report">Faculty Course Report</option>
              <option value="Course Completion Analytics">Course Completion Analytics</option>
              <option value="Question Datasets Usage Report">Question Datasets Usage Report</option>
              <option value="Leaderboard Summary Report">Leaderboard Summary Report</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Export File Format</label>
            <select 
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-600 font-medium"
            >
              <option value="PDF">PDF Document (.pdf)</option>
              <option value="Excel">Excel Spreadsheet (.xlsx)</option>
              <option value="CSV">CSV Data File (.csv)</option>
            </select>
          </div>

          <div className="flex items-end">
            <button 
              onClick={handleGenerateReport}
              disabled={generating}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2"
            >
              {generating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
              {generating ? 'Generating Document...' : `Generate & Export ${format}`}
            </button>
          </div>
        </div>
      </div>

      {/* Generated Reports Table */}
      <div className="card-eq overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Report Audit History</h4>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-200 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">Report Title</th>
                <th className="py-3.5 px-4">Report Type</th>
                <th className="py-3.5 px-4">Generated By</th>
                <th className="py-3.5 px-4">Format</th>
                <th className="py-3.5 px-4">Generated At</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {loading ? (
                <tr><td colSpan="6" className="p-8 text-center text-gray-500">Loading Report History...</td></tr>
              ) : reports.map((r) => (
                <tr key={r.id} className="hover:bg-blue-50/40 transition-colors">
                  <td className="py-3 px-4 font-bold text-gray-900 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-blue-600" />
                    {r.report_title}
                  </td>
                  <td className="py-3 px-4 text-gray-700 font-semibold">{r.report_type}</td>
                  <td className="py-3 px-4 font-medium text-gray-800">{r.generated_by}</td>
                  <td className="py-3 px-4">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100">
                      {r.file_format}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-500">{new Date(r.generated_at).toLocaleString()}</td>
                  <td className="py-3 px-4 text-right">
                    <button 
                      onClick={handleGenerateReport}
                      className="px-3 py-1 bg-blue-50 text-blue-600 font-bold text-xs rounded-lg hover:bg-blue-100"
                    >
                      Re-download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
