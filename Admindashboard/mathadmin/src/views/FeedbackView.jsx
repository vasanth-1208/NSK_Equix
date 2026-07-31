import React, { useEffect, useState } from 'react';
import { fetchFeedback } from '../api/client';
import { MessageSquare, Star, CheckCircle, Clock } from 'lucide-react';

export default function FeedbackView() {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeedback()
      .then(res => {
        if (res.success) setFeedback(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="card-eq p-5">
        <h2 className="text-lg font-extrabold text-gray-900">User Feedback & Ticket Inquiries</h2>
        <p className="text-xs text-gray-500">Student and faculty suggestions, rating feedback, and feature requests.</p>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="p-8 text-center text-gray-500">Loading user feedback...</div>
        ) : feedback.map((f) => (
          <div key={f.id} className="card-eq p-5 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-xl font-bold text-xs border border-blue-100">
                  {f.role}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">{f.user_name}</h4>
                  <span className="text-[10px] text-gray-400">{new Date(f.date).toLocaleString()}</span>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {[...Array(f.rating || 5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>

            <p className="text-xs text-gray-700 bg-gray-50 p-3 rounded-xl border border-gray-100 font-medium">
              "{f.message}"
            </p>

            <div className="flex items-center justify-between text-xs pt-1">
              <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">{f.category}</span>
              <span className="badge-active">{f.status}</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
