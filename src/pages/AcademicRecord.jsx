import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import * as api from '../services/api';
import { Award, BookOpen, GraduationCap, CheckCircle2, XCircle, Clock, Calendar, Download, Loader2 } from 'lucide-react';

const AcademicRecord = () => {
  const navigate = useNavigate();
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRecord();
  }, []);

  const loadRecord = async () => {
    try {
      const data = await api.getAcademicRecord();
      setRecord(data);
    } catch (e) {
      console.error('Failed to load academic record:', e);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (isoString) => {
    if (!isoString) return 'N/A';
    return new Date(isoString).toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-primary">
        <Loader2 size={48} className="animate-spin mb-4" />
        <p className="font-semibold text-lg text-main-text">Retrieving Academic Transcript...</p>
      </div>
    );
  }

  if (!record) {
    return (
      <div className="max-w-4xl mx-auto py-12 text-center text-secondary-text">
        Failed to load academic record.
      </div>
    );
  }

  const isCompleted = record.enrollment_status === 'COMPLETED';

  return (
    <div className="max-w-4xl mx-auto py-8 space-y-8">
      {/* Official Header */}
      <div className="flex items-center justify-between border-b-2 border-slate-800 pb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center text-white shrink-0">
            <GraduationCap size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 font-serif tracking-tight">Official Academic Transcript</h1>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest mt-1">EduMind Virtual Academy</p>
          </div>
        </div>
        <button className="flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-dark transition-colors px-4 py-2 rounded-lg hover:bg-primary/5">
          <Download size={16} /> Print Transcript
        </button>
      </div>

      {/* Student & Course Info Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6 bg-slate-50 border border-slate-200">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">Student Information</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-slate-500 font-medium">Student ID</span>
              <span className="text-sm font-bold text-slate-900 font-mono">{record.student_id.slice(0, 8).toUpperCase()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-slate-500 font-medium">Enrolled Date</span>
              <span className="text-sm font-bold text-slate-900">{formatDate(record.enrolled_at)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-slate-500 font-medium">Status</span>
              <span className={`text-sm font-bold px-2 py-0.5 rounded ${isCompleted ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                {record.enrollment_status.replace('_', ' ')}
              </span>
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-slate-50 border border-slate-200">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">Course Information</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-slate-500 font-medium">Course Code</span>
              <span className="text-sm font-bold text-slate-900 font-mono">{record.course_code}</span>
            </div>
            <div className="flex justify-between items-start">
              <span className="text-sm text-slate-500 font-medium shrink-0">Course Name</span>
              <span className="text-sm font-bold text-slate-900 text-right">{record.course_title}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-slate-500 font-medium">Instructor</span>
              <span className="text-sm font-bold text-slate-900">{record.instructor}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Aggregate Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-5 text-center border border-slate-200 bg-white">
          <BookOpen size={20} className="mx-auto text-primary mb-2" />
          <p className="text-2xl font-extrabold text-slate-900">{record.lessons_completed}</p>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Lessons Completed</p>
        </Card>
        <Card className="p-5 text-center border border-slate-200 bg-white">
          <Award size={20} className="mx-auto text-indigo-500 mb-2" />
          <p className="text-2xl font-extrabold text-slate-900">{record.overall_mastery}%</p>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Overall Mastery</p>
        </Card>
        <Card className="p-5 text-center border border-slate-200 bg-white">
          <Clock size={20} className="mx-auto text-emerald-500 mb-2" />
          <p className="text-2xl font-extrabold text-slate-900">{record.units_completed.length}/6</p>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Units Completed</p>
        </Card>
        <Card className="p-5 text-center border border-slate-200 bg-white">
          <GraduationCap size={20} className="mx-auto text-rose-500 mb-2" />
          <p className="text-2xl font-extrabold text-slate-900">{record.final_percentage !== null ? `${record.final_percentage}%` : 'N/A'}</p>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Final Grade</p>
        </Card>
      </div>

      {/* Examination Records Table */}
      <Card className="border border-slate-200 bg-white overflow-hidden shadow-sm">
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
          <Award size={18} className="text-slate-700" />
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Examination Records</h2>
        </div>
        
        {record.exam_records?.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-white text-xs uppercase font-bold text-slate-400 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4">Examination</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Date Completed</th>
                  <th className="px-6 py-4">Score</th>
                  <th className="px-6 py-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {record.exam_records.map((exam, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-900">
                      {exam.exam_title}
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-600 font-mono">
                        {exam.exam_type?.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      {formatDate(exam.submitted_at)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`font-extrabold ${exam.passed ? 'text-emerald-600' : 'text-rose-600'}`}>
                          {exam.percentage}%
                        </span>
                        <span className="text-xs text-slate-400">({exam.score}/{exam.total_marks})</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {exam.passed ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-100">
                          <CheckCircle2 size={12} /> PASS
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 bg-rose-50 px-2 py-1 rounded-md border border-rose-100">
                          <XCircle size={12} /> FAIL
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center text-slate-500">
            <p>No examinations have been completed yet.</p>
          </div>
        )}
      </Card>
      
      {/* Footer / Signature Line */}
      <div className="pt-12 pb-8 flex justify-between items-end border-t border-slate-200 mt-12 px-4">
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Date Issued</p>
          <p className="text-sm font-semibold text-slate-900">{formatDate(new Date().toISOString())}</p>
        </div>
        <div className="text-right">
          <div className="border-b border-slate-400 w-48 mb-2 mx-auto"></div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Registrar Signature</p>
        </div>
      </div>
    </div>
  );
};

export default AcademicRecord;
