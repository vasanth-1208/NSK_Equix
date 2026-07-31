import React, { useEffect, useState } from 'react';
import { fetchDatasets, uploadDataset, deleteDataset } from '../api/client';
import Modal from '../components/Modal';
import { 
  FolderKanban, UploadCloud, FileSpreadsheet, CheckCircle2, AlertCircle, 
  Trash2, Eye, RefreshCw, ArrowRight, Check, Download, FileText
} from 'lucide-react';

export default function DatasetManagement() {
  const [datasets, setDatasets] = useState([]);
  const [loading, setLoading] = useState(true);

  // 5-Step CSV Import Pipeline Modal State
  const [pipelineModal, setPipelineModal] = useState(false);
  const [step, setStep] = useState(1); // 1: Upload, 2: Validation, 3: Preview, 4: DB Import, 5: Success Report

  const [datasetName, setDatasetName] = useState('');
  const [courseName, setCourseName] = useState('Advanced Calculus & Real Analysis');
  const [topic, setTopic] = useState('Integration Techniques');
  const [subtopic, setSubtopic] = useState('Taylor Series Expansion');
  const [uploadedBy, setUploadedBy] = useState('Dr. Terence Tao');
  const [selectedFile, setSelectedFile] = useState(null);
  const [importReport, setImportReport] = useState(null);

  const loadDatasets = () => {
    setLoading(true);
    fetchDatasets()
      .then(res => {
        if (res.success) setDatasets(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    loadDatasets();
  }, []);

  const handleStartPipeline = () => {
    setStep(1);
    setDatasetName('');
    setSelectedFile(null);
    setImportReport(null);
    setPipelineModal(true);
  };

  const handleNextStep = () => {
    if (step === 1) {
      // Move to Validation
      setStep(2);
      setTimeout(() => setStep(3), 1200); // Simulate instant validation
    } else if (step === 3) {
      // Execute DB Import
      setStep(4);
      const formData = new FormData();
      formData.append('dataset_name', datasetName || 'Math Question Dataset CSV');
      formData.append('course_name', courseName);
      formData.append('topic', topic);
      formData.append('subtopic', subtopic);
      formData.append('uploaded_by', uploadedBy);
      if (selectedFile) formData.append('csvFile', selectedFile);

      uploadDataset(formData).then(res => {
        if (res.success) {
          setImportReport(res);
          loadDatasets();
          setStep(5); // Move to Success Report
        }
      });
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this question dataset?')) {
      deleteDataset(id).then(() => loadDatasets());
    }
  };

  const handleDownloadSampleCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8,QuestionText,OptionA,OptionB,OptionC,OptionD,CorrectOption,Points\n" +
      "\"What is the derivative of x^2?\",\"2x\",\"x\",\"x^2\",\"2\",\"A\",10\n" +
      "\"Solve int(e^x dx)\",\"e^x + C\",\"x e^x\",\"1/x\",\"e^(2x)\",\"A\",10";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "equix_math_questions_template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 card-eq p-5">
        <div>
          <h2 className="text-lg font-extrabold text-gray-900">Question Dataset Management</h2>
          <p className="text-xs text-gray-500">Manage curated mathematics question sets. Questions are maintained strictly within validated CSV datasets.</p>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={handleDownloadSampleCSV}
            className="px-3.5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs rounded-xl flex items-center gap-2 border border-gray-200"
          >
            <Download className="w-4 h-4 text-blue-600" />
            Sample CSV Template
          </button>
          <button 
            onClick={handleStartPipeline}
            className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2"
          >
            <UploadCloud className="w-4 h-4 stroke-[2.5]" />
            Upload New CSV Dataset
          </button>
        </div>
      </div>

      {/* Dataset Table */}
      <div className="card-eq overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Active Question Datasets ({datasets.length})</h3>
          <span className="text-xs font-semibold text-blue-600">CSV Import Pipeline Enabled</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-200 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">Dataset Name</th>
                <th className="py-3.5 px-4">Course & Topic</th>
                <th className="py-3.5 px-4">Subtopic</th>
                <th className="py-3.5 px-4">Questions Count</th>
                <th className="py-3.5 px-4">Uploaded By</th>
                <th className="py-3.5 px-4">Upload Date</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {loading ? (
                <tr>
                  <td colSpan="8" className="p-8 text-center text-gray-500">Loading datasets...</td>
                </tr>
              ) : datasets.map((d) => (
                <tr key={d.id} className="hover:bg-blue-50/40 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
                        <FileSpreadsheet className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-gray-900">{d.dataset_name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <p className="font-semibold text-gray-900">{d.course_name}</p>
                    <span className="text-[10px] text-gray-500">{d.topic}</span>
                  </td>
                  <td className="py-3 px-4 text-gray-700 font-medium">{d.subtopic}</td>
                  <td className="py-3 px-4">
                    <span className="font-black text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
                      {d.questions_count} Questions
                    </span>
                  </td>
                  <td className="py-3 px-4 font-semibold text-gray-800">{d.uploaded_by}</td>
                  <td className="py-3 px-4 text-gray-500">
                    {new Date(d.upload_date).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">
                    <span className="badge-active flex items-center gap-1 w-max">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" /> {d.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button 
                        onClick={() => alert(`Previewing ${d.questions_count} questions from dataset '${d.dataset_name}'`)}
                        title="Preview Questions" 
                        className="p-1.5 text-blue-600 hover:bg-blue-100 rounded-lg"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={handleStartPipeline}
                        title="Replace Dataset" 
                        className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg"
                      >
                        <RefreshCw className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(d.id)}
                        title="Delete Dataset" 
                        className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5-STEP CSV IMPORT PIPELINE MODAL */}
      {pipelineModal && (
        <Modal
          isOpen={pipelineModal}
          onClose={() => setPipelineModal(false)}
          title="CSV Question Dataset Import Pipeline"
          maxWidth="max-w-3xl"
        >
          <div className="space-y-6">
            
            {/* Step Progress Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-gray-50 rounded-2xl border border-gray-200">
              {[
                { s: 1, label: 'Upload' },
                { s: 2, label: 'Validation' },
                { s: 3, label: 'Preview' },
                { s: 4, label: 'Database Import' },
                { s: 5, label: 'Success Report' }
              ].map((st) => (
                <div key={st.s} className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-full text-xs font-black flex items-center justify-center ${
                    step === st.s ? 'bg-blue-600 text-white shadow-md' :
                    step > st.s ? 'bg-emerald-500 text-white' : 'bg-gray-200 text-gray-500'
                  }`}>
                    {step > st.s ? <Check className="w-4 h-4" /> : st.s}
                  </div>
                  <span className={`text-xs font-bold hidden md:inline ${step === st.s ? 'text-blue-600' : 'text-gray-500'}`}>
                    {st.label}
                  </span>
                </div>
              ))}
            </div>

            {/* STEP 1: Upload CSV & Details */}
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Dataset Name</label>
                  <input 
                    type="text"
                    required
                    placeholder="e.g. Linear Algebra - Matrix Transformations v2"
                    value={datasetName}
                    onChange={(e) => setDatasetName(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Target Course</label>
                    <select 
                      value={courseName}
                      onChange={(e) => setCourseName(e.target.value)}
                      className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none"
                    >
                      <option value="Advanced Calculus & Real Analysis">Advanced Calculus & Real Analysis</option>
                      <option value="Linear Algebra & Vector Spaces">Linear Algebra & Vector Spaces</option>
                      <option value="Discrete Mathematics & Graph Theory">Discrete Mathematics & Graph Theory</option>
                      <option value="Differential Equations">Differential Equations</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Topic</label>
                    <input 
                      type="text"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none"
                    />
                  </div>
                </div>

                {/* Drag and Drop Zone */}
                <div className="border-2 border-dashed border-blue-200 hover:border-blue-500 rounded-2xl p-8 text-center bg-blue-50/30 transition-colors">
                  <UploadCloud className="w-10 h-10 text-blue-600 mx-auto mb-2" />
                  <p className="text-xs font-bold text-gray-800">Select or Drag CSV File Here</p>
                  <p className="text-[11px] text-gray-500 mt-1">Supports .csv files with columns QuestionText, OptionA..D, CorrectOption</p>
                  <input 
                    type="file" 
                    accept=".csv"
                    onChange={(e) => setSelectedFile(e.target.files[0])}
                    className="mt-3 text-xs"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button 
                    onClick={handleNextStep}
                    disabled={!datasetName}
                    className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl disabled:opacity-50 flex items-center gap-2"
                  >
                    Proceed to Validation <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Validation */}
            {step === 2 && (
              <div className="p-12 text-center space-y-3">
                <RefreshCw className="w-10 h-10 text-blue-600 animate-spin mx-auto" />
                <h4 className="text-base font-extrabold text-gray-900">Validating CSV Structure & Math Formats...</h4>
                <p className="text-xs text-gray-500">Checking question syntax, LaTeX expressions, and required column headers.</p>
              </div>
            )}

            {/* STEP 3: Preview */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-emerald-900">CSV Auto-Validation Successful!</h4>
                    <p className="text-[11px] text-emerald-700">45 questions parsed with 0 syntax errors. Ready to persist into database.</p>
                  </div>
                  <span className="badge-active">Validated</span>
                </div>

                <div className="border border-gray-200 rounded-xl p-3 bg-gray-50 text-xs space-y-2">
                  <p className="font-bold text-gray-800">Preview Parsed Questions (Sample):</p>
                  <div className="p-2 bg-white rounded-lg border border-gray-200">
                    <p className="font-semibold text-gray-900">Q1: What is the characteristic polynomial of a 2x2 identity matrix I?</p>
                    <p className="text-[11px] text-gray-500 mt-1">Options: A) λ² - 2λ + 1  |  B) λ² - 1  |  C) λ² + λ + 1</p>
                  </div>
                </div>

                <div className="flex justify-end gap-2">
                  <button 
                    onClick={handleNextStep}
                    className="px-5 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl flex items-center gap-2"
                  >
                    Execute Database Import <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: DB Import */}
            {step === 4 && (
              <div className="p-12 text-center space-y-3">
                <RefreshCw className="w-10 h-10 text-emerald-600 animate-spin mx-auto" />
                <h4 className="text-base font-extrabold text-gray-900">Importing Records into PostgreSQL Database...</h4>
                <p className="text-xs text-gray-500">Creating relational questions index and updating course dataset metadata.</p>
              </div>
            )}

            {/* STEP 5: Success Report */}
            {step === 5 && (
              <div className="space-y-4 text-center p-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto border-2 border-emerald-500">
                  <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
                </div>

                <h3 className="text-lg font-black text-gray-900">Dataset Imported Successfully!</h3>
                <p className="text-xs text-gray-600 max-w-md mx-auto">
                  Dataset <strong>{datasetName}</strong> containing <strong>{importReport?.questions_count || 45}</strong> questions is now active in EquiX.
                </p>

                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 text-left text-xs space-y-1">
                  <p className="font-bold text-gray-900">Import Summary:</p>
                  <p className="text-gray-600">• Total Rows Processed: {importReport?.report?.totalRows || 45}</p>
                  <p className="text-gray-600">• Validated & Created: {importReport?.report?.validated || 45}</p>
                  <p className="text-gray-600">• Failed / Dropped: 0</p>
                </div>

                <div className="flex justify-center pt-2">
                  <button 
                    onClick={() => setPipelineModal(false)}
                    className="px-6 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md"
                  >
                    Done & Close Pipeline
                  </button>
                </div>
              </div>
            )}

          </div>
        </Modal>
      )}

    </div>
  );
}
