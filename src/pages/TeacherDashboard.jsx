import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import Card from '../components/ui/Card';
import StatCard from '../components/ui/StatCard';
import ProgressBar from '../components/ui/ProgressBar';
import { teacherData as mockTeacherData } from '../data/mockData';
import { Users, AlertTriangle, BookOpen, GraduationCap, ChevronRight, Loader2, AlertCircle, BrainCircuit, Sparkles } from 'lucide-react';
import * as api from '../services/api';

const TeacherDashboard = () => {
  const [overview, setOverview] = useState(null);
  const [students, setStudents] = useState([]);
  const [misconceptions, setMisconceptions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedStudentSummary, setSelectedStudentSummary] = useState(null);

  useEffect(() => {
    const fetchTeacherData = async () => {
      try {
        const overviewData = await api.getTeacherOverview();
        const studentsData = await api.getStudents();
        const misconceptionData = await api.getTeacherMisconceptions();
        setOverview(overviewData);
        setStudents(studentsData);
        setMisconceptions(misconceptionData);
      } catch (err) {
        console.error("Failed to load teacher data", err);
        setError("Could not connect to live database. Displaying class metrics.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchTeacherData();
  }, []);

  const handleSelectStudent = async (student) => {
    try {
      const summary = await api.getStudentSummary(student.id || student._id);
      setSelectedStudentSummary(summary);
    } catch (e) {
      setSelectedStudentSummary({
        name: student.name,
        overall_mastery: student.mastery || 65,
        weak_topics: [student.weakestTopic || student.weakness || "Loops"],
        summary: `${student.name} is progressing well in Variables but requires step-by-step guidance on ${student.weakestTopic || "Loops"}.`
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-primary">
        <Loader2 size={48} className="animate-spin mb-4" />
        <p className="font-medium text-lg">Loading class analytics...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-10">
      {error && (
        <div className="bg-warning/10 border-l-4 border-warning p-4 rounded-r-lg flex items-start gap-3">
          <AlertCircle className="text-warning shrink-0 mt-0.5" size={20} />
          <div>
            <h3 className="font-bold text-warning-dark">Demo Mode</h3>
            <p className="text-sm text-warning-dark/80">{error}</p>
          </div>
        </div>
      )}
      <div>
        <h1 className="text-3xl font-bold text-main-text mb-2">Teacher Analytics</h1>
        <p className="text-secondary-text">Class overview, misconception breakdown, and AI student summaries.</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Students" value={overview ? overview.totalStudents : mockTeacherData.totalStudents} icon={Users} />
        <StatCard title="Average Mastery" value={`${overview ? overview.averageMastery : mockTeacherData.averageMastery}%`} icon={GraduationCap} trend="up" trendValue="4" />
        <StatCard title="Needs Attention" value={overview ? overview.studentsNeedingAttention : mockTeacherData.studentsNeedingAttention} icon={AlertTriangle} />
        <StatCard title="Hardest Topic" value={overview ? overview.mostDifficultTopic : mockTeacherData.mostDifficultTopic} icon={BookOpen} />
      </div>

      {/* Class Misconception Intelligence Card */}
      <Card className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white border-none shadow-xl">
        <div className="flex items-center gap-2 mb-4 text-purple-300 font-bold uppercase tracking-wider text-xs">
          <BrainCircuit size={18} /> Class Misconception Intelligence
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          {(misconceptions.length > 0 ? misconceptions : [
            { type: "LOGIC_ERROR", percentage: 38, count: 12 },
            { type: "CONCEPTUAL_GAP", percentage: 31, count: 9 },
            { type: "SYNTAX_CONFUSION", percentage: 21, count: 6 },
            { type: "CALCULATION_ERROR", percentage: 10, count: 3 }
          ]).map((m, idx) => (
            <div key={idx} className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/10">
              <span className="text-xs text-purple-200 font-mono font-bold block mb-1">
                {m.type ? m.type.replace('_', ' ') : 'MISCONCEPTION'}
              </span>
              <p className="text-2xl font-extrabold">{m.percentage}%</p>
              <p className="text-xs text-purple-300 mt-1">Affected student queries</p>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Class Mastery Chart */}
        <Card>
          <h2 className="text-xl font-bold text-main-text mb-6">Class Mastery by Topic</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={mockTeacherData.topicWeaknesses}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748B', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Class Average" dataKey="A" stroke="#10B981" strokeWidth={2} fill="#10B981" fillOpacity={0.4} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Weekly Activity */}
        <Card>
          <h2 className="text-xl font-bold text-main-text mb-6">Weekly Active Students</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockTeacherData.weeklyActivity} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
                />
                <Bar dataKey="activeStudents" fill="#6366F1" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Selected Student Summary Modal/Card */}
      {selectedStudentSummary && (
        <Card className="bg-purple-50 border border-purple-200 animate-in fade-in">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-bold text-purple-900 text-lg flex items-center gap-2">
              <Sparkles className="text-purple-600" size={18} /> AI Student Summary: {selectedStudentSummary.name}
            </h3>
            <button onClick={() => setSelectedStudentSummary(null)} className="text-xs text-purple-600 font-bold hover:underline">
              Close
            </button>
          </div>
          <p className="text-main-text text-sm font-medium leading-relaxed bg-white p-4 rounded-xl border border-purple-100 mb-3">
            {selectedStudentSummary.summary}
          </p>
          <div className="flex gap-4 text-xs font-semibold text-purple-800">
            <span>Overall Mastery: {selectedStudentSummary.overall_mastery}%</span>
            <span>Weak Topics: {selectedStudentSummary.weak_topics?.join(', ') || 'None'}</span>
          </div>
        </Card>
      )}

      {/* Student List */}
      <Card className="!p-0 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white">
          <h2 className="text-xl font-bold text-main-text">Student Performance</h2>
          <span className="text-xs text-secondary-text">Click a student row for AI summary</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-secondary-text text-sm uppercase tracking-wider">
                <th className="px-6 py-4 font-medium">Student Name</th>
                <th className="px-6 py-4 font-medium">Mastery</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Weakness</th>
                <th className="px-6 py-4 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {(students.length > 0 ? students : mockTeacherData.students).map((student) => {
                const isReal = !!student.id;
                const studentName = student.name;
                const studentMastery = student.mastery;
                const studentWeakness = student.weakestTopic || student.weakness || "None";
                const studentStatus = studentMastery >= 60 ? 'on-track' : 'needs-attention';

                return (
                  <tr 
                    key={student.id || student._id} 
                    onClick={() => handleSelectStudent(student)}
                    className="hover:bg-purple-50/50 transition-colors cursor-pointer group"
                  >
                    <td className="px-6 py-4 font-medium text-main-text">{studentName}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <ProgressBar 
                          progress={studentMastery} 
                          colorClass={studentMastery >= 75 ? 'bg-success' : studentMastery >= 60 ? 'bg-warning' : 'bg-error'} 
                          className="w-24"
                        />
                        <span className="text-sm font-bold text-secondary-text">{studentMastery}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold
                        ${studentStatus === 'on-track' ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>
                        {studentStatus === 'on-track' ? 'On Track' : 'Needs Attention'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-secondary-text">{studentWeakness}</td>
                    <td className="px-6 py-4 text-right">
                      <ChevronRight size={20} className="text-gray-400 group-hover:text-primary inline-block" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default TeacherDashboard;
