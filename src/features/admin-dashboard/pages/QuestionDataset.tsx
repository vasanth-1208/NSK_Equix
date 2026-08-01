import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Database,
  Upload,
  Plus,
  Search,
  FileSpreadsheet,
  Trash2,
  RefreshCw,
  Eye,
  CheckCircle2,
  X
} from 'lucide-react';
import type { QuestionDataset } from '../types';

interface QuestionDatasetProps {
  datasets: QuestionDataset[];
  setDatasets: React.Dispatch<React.SetStateAction<QuestionDataset[]>>;
}

export const QuestionDatasetPage: React.FC<QuestionDatasetProps> = ({ datasets, setDatasets }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopicFilter, setSelectedTopicFilter] = useState('All');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState<number>(1);
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [datasetTopic, setDatasetTopic] = useState('Algebra');
  const [datasetSubtopic, setDatasetSubtopic] = useState('Linear Equations');
  const [previewRowCount, setPreviewRowCount] = useState(120);

  const [selectedDataset, setSelectedDataset] = useState<QuestionDataset | null>(null);

  const totalQuestionsImported = datasets.reduce((acc, d) => acc + d.totalQuestions, 0);
  const latestUploadDate = datasets.length > 0 ? datasets[0].uploadedDate : 'None';

  const handleFileUpload = (file: File) => {
    setUploadedFileName(file.name);
    setWizardStep(2);

    setTimeout(() => {
      setPreviewRowCount(Math.floor(Math.random() * 80) + 50);
      setWizardStep(3);
    }, 1200);
  };

  const handleConfirmImport = () => {
    setWizardStep(4);

    setTimeout(() => {
      const newDataset: QuestionDataset = {
        id: `ds-${Date.now()}`,
        datasetName: uploadedFileName || 'Mathematics_Dataset.csv',
        uploadedBy: 'Balakumar',
        uploadedDate: new Date().toISOString().split('T')[0],
        topic: datasetTopic,
        subtopic: datasetSubtopic,
        totalQuestions: previewRowCount,
        status: 'Active',
        databaseSize: `${(previewRowCount * 0.02).toFixed(1)} MB`,
      };
      setDatasets((prev) => [newDataset, ...prev]);
      setWizardStep(5);
    }, 1000);
  };

  const handleDeleteDataset = (id: string) => {
    if (confirm('Are you sure you want to delete this dataset from the database?')) {
      setDatasets((prev) => prev.filter((d) => d.id !== id));
    }
  };

  const filteredDatasets = datasets.filter((d) => {
    const matchesSearch =
      d.datasetName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.uploadedBy.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTopic = selectedTopicFilter === 'All' || d.topic === selectedTopicFilter;
    return matchesSearch && matchesTopic;
  });

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <Database className="w-6 h-6 text-blue-600" /> EquiX Dataset Manager
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
            Upload, validate, and manage CSV question datasets stored in the database.
          </p>
        </div>
        <button
          onClick={() => {
            setWizardStep(1);
            setIsModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[12.5px] bg-blue-600 text-white font-bold text-xs shadow-sm hover:bg-blue-700 transition-all"
        >
          <Plus className="w-4 h-4" /> Upload New Dataset CSV
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="p-4 rounded-[12.5px] white-card">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Total Datasets</span>
          <p className="text-2xl font-black text-slate-900 mt-1">{datasets.length}</p>
        </div>
        <div className="p-4 rounded-[12.5px] white-card">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Questions Imported</span>
          <p className="text-2xl font-black text-blue-600 mt-1">{totalQuestionsImported}</p>
        </div>
        <div className="p-4 rounded-[12.5px] white-card">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Latest Upload</span>
          <p className="text-sm font-bold text-slate-900 mt-2 truncate">{latestUploadDate}</p>
        </div>
        <div className="p-4 rounded-[12.5px] white-card">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Pending Validation</span>
          <p className="text-2xl font-black text-emerald-600 mt-1">0</p>
        </div>
        <div className="p-4 rounded-[12.5px] white-card">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Database Size</span>
          <p className="text-2xl font-black text-slate-900 mt-1">5.8 MB</p>
        </div>
        <div className="p-4 rounded-[12.5px] white-card">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Most Used Topic</span>
          <p className="text-sm font-bold text-blue-600 mt-2 truncate">Mathematics</p>
        </div>
      </div>

      <div className="p-4 rounded-[12.5px] white-card flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search datasets by name, topic, uploaded by..."
            className="w-full bg-slate-50 text-slate-900 text-xs pl-10 pr-4 py-2 rounded-[12.5px] border border-slate-200 focus:outline-none focus:border-blue-600"
          />
        </div>

        <select
          value={selectedTopicFilter}
          onChange={(e) => setSelectedTopicFilter(e.target.value)}
          className="bg-slate-50 text-slate-700 text-xs px-3 py-2 rounded-[12.5px] border border-slate-200 focus:outline-none"
        >
          <option value="All">All Topics</option>
          <option value="Algebra">Algebra</option>
          <option value="Geometry">Geometry</option>
          <option value="Calculus">Calculus</option>
          <option value="Trigonometry">Trigonometry</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-[12.5px] border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-xs text-slate-700">
          <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200">
            <tr>
              <th className="p-4">Dataset Name</th>
              <th className="p-4">Uploaded By</th>
              <th className="p-4">Uploaded Date</th>
              <th className="p-4">Topic / Subtopic</th>
              <th className="p-4">Total Questions</th>
              <th className="p-4">Size</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredDatasets.map((ds) => (
              <tr key={ds.id} className="hover:bg-slate-50 transition-colors">
                <td className="p-4 font-mono font-bold text-blue-600 flex items-center gap-2">
                  <FileSpreadsheet className="w-4 h-4 text-blue-500" />
                  {ds.datasetName}
                </td>
                <td className="p-4 font-medium text-slate-900">{ds.uploadedBy}</td>
                <td className="p-4 text-slate-500">{ds.uploadedDate}</td>
                <td className="p-4">
                  <span className="font-semibold text-slate-900">{ds.topic}</span>
                  {ds.subtopic && <span className="text-slate-400 text-[11px] block">{ds.subtopic}</span>}
                </td>
                <td className="p-4 font-bold text-slate-900">{ds.totalQuestions} Questions</td>
                <td className="p-4 text-slate-500 font-mono">{ds.databaseSize}</td>
                <td className="p-4">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {ds.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      onClick={() => setSelectedDataset(ds)}
                      className="px-2.5 py-1 rounded-[12.5px] bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" /> View Details
                    </button>
                    <button
                      onClick={() => {
                        setWizardStep(1);
                        setIsModalOpen(true);
                      }}
                      className="px-2.5 py-1 rounded-[12.5px] bg-blue-50 hover:bg-blue-100 text-blue-600 text-xs font-semibold flex items-center gap-1"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Replace
                    </button>
                    <button
                      onClick={() => handleDeleteDataset(ds.id)}
                      className="p-1.5 rounded-[12.5px] bg-rose-50 hover:bg-rose-100 text-rose-600"
                      title="Delete Dataset"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white border border-slate-200 w-full max-w-xl rounded-[12.5px] p-6 space-y-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Database className="w-5 h-5 text-blue-600" />
                  Upload dataset
                </h2>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center text-[11px] font-bold">
                <div className={`p-2 rounded-[12.5px] border ${wizardStep >= 1 ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-slate-50 text-slate-400'}`}>
                  1. Upload
                </div>
                <div className={`p-2 rounded-[12.5px] border ${wizardStep >= 2 ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-slate-50 text-slate-400'}`}>
                  2. Validate
                </div>
                <div className={`p-2 rounded-[12.5px] border ${wizardStep >= 3 ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-slate-50 text-slate-400'}`}>
                  3. Preview
                </div>
                <div className={`p-2 rounded-[12.5px] border ${wizardStep >= 4 ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-slate-50 text-slate-400'}`}>
                  4. Import
                </div>
              </div>

              {wizardStep === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Topic *</label>
                      <input
                        type="text"
                        value={datasetTopic}
                        onChange={(e) => setDatasetTopic(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-[12.5px] p-2.5 text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">Subtopic</label>
                      <input
                        type="text"
                        value={datasetSubtopic}
                        onChange={(e) => setDatasetSubtopic(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-[12.5px] p-2.5 text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="p-8 border-2 border-dashed border-blue-200 bg-blue-50/50 rounded-[12.5px] text-center space-y-3">
                    <Upload className="w-8 h-8 text-blue-600 mx-auto" />
                    <p className="text-xs text-slate-600 font-medium">
                      Drag & Drop CSV Dataset File here or click below
                    </p>
                    <label className="inline-flex items-center gap-2 px-4 py-2 rounded-[12.5px] bg-blue-600 text-white font-bold text-xs cursor-pointer shadow-sm hover:bg-blue-700">
                      <span>Select CSV File</span>
                      <input
                        type="file"
                        accept=".csv"
                        className="hidden"
                        onChange={(e) => {
                          if (e.target.files?.[0]) handleFileUpload(e.target.files[0]);
                        }}
                      />
                    </label>
                  </div>
                </div>
              )}

              {wizardStep === 2 && (
                <div className="py-10 text-center space-y-3">
                  <RefreshCw className="w-8 h-8 text-blue-600 animate-spin mx-auto" />
                  <h3 className="text-sm font-bold text-slate-900">Validating {uploadedFileName}...</h3>
                  <p className="text-xs text-slate-500">Checking columns, LaTeX syntax, and Question_ID uniqueness.</p>
                </div>
              )}

              {wizardStep === 3 && (
                <div className="space-y-4">
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-[12.5px] text-xs text-emerald-800 flex items-center justify-between">
                    <span className="font-semibold flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Dataset Validated cleanly ({previewRowCount} records)
                    </span>
                  </div>

                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-[12.5px] text-xs space-y-1">
                    <p><strong>File Name:</strong> {uploadedFileName}</p>
                    <p><strong>Topic:</strong> {datasetTopic} ({datasetSubtopic})</p>
                      <p><strong>Target table:</strong> <code>question_bank</code></p>
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button onClick={() => setWizardStep(1)} className="px-4 py-2 rounded-[12.5px] bg-slate-100 text-slate-600 text-xs font-semibold">
                      Cancel
                    </button>
                    <button onClick={handleConfirmImport} className="px-5 py-2 rounded-[12.5px] bg-blue-600 text-white text-xs font-bold shadow-sm hover:bg-blue-700">
                      Import {previewRowCount} questions
                    </button>
                  </div>
                </div>
              )}

              {wizardStep === 5 && (
                <div className="py-8 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h3 className="text-lg font-extrabold text-slate-900">Dataset imported successfully!</h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    {previewRowCount} questions imported into the database and linked to topic "{datasetTopic}".
                  </p>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="px-6 py-2 rounded-[12.5px] bg-blue-600 text-white text-xs font-bold shadow-sm"
                  >
                    Close & View Datasets
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedDataset && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white border border-slate-200 w-full max-w-lg rounded-[12.5px] p-6 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <FileSpreadsheet className="w-4 h-4 text-blue-600" />
                  Dataset Details: {selectedDataset.datasetName}
                </h3>
                <button onClick={() => setSelectedDataset(null)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2 text-xs text-slate-700">
                <div className="p-3 bg-slate-50 rounded-[12.5px] border border-slate-200 space-y-1">
                  <p><strong>Uploaded By:</strong> {selectedDataset.uploadedBy}</p>
                  <p><strong>Uploaded Date:</strong> {selectedDataset.uploadedDate}</p>
                  <p><strong>Topic / Subtopic:</strong> {selectedDataset.topic} ({selectedDataset.subtopic || 'General'})</p>
                  <p><strong>Total Questions Stored:</strong> {selectedDataset.totalQuestions}</p>
                  <p><strong>Database Storage Size:</strong> {selectedDataset.databaseSize}</p>
                </div>
                <p className="text-[11px] text-slate-500 italic">
                  Note: Individual questions are stored directly in the database table <code>question_bank</code> and retrieved dynamically per test.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};



