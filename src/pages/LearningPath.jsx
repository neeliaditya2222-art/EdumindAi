import React, { useState, useEffect } from 'react';
import * as api from '../services/api';
import { COURSE_CS101_FE } from '../data/courseData';
import AcademicHierarchy from '../components/learning/AcademicHierarchy';
import AssessmentCenter from '../components/learning/AssessmentCenter';
import AcademicPerformance from '../components/learning/AcademicPerformance';
import { BookOpen, Award, BarChart2, GraduationCap, Clock, Users, Sparkles, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import ProgressBar from '../components/ui/ProgressBar';

const LearningPath = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('curriculum');
  const [progress, setProgress] = useState({}); // { lessonId: true, ... }
  const [overallProgress, setOverallProgress] = useState(0);

  // Focus topic state passed from LessonView navigation
  const [focusTopic, setFocusTopic] = useState(() => {
    if (location.state?.highlightLessonId) {
      return location.state;
    }
    try {
      const saved = sessionStorage.getItem('edumind_focus_lesson');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Date.now() - (parsed.timestamp || 0) < 600000) { // 10 minutes cache
          return parsed;
        }
      }
    } catch (e) {}
    return null;
  });

  useEffect(() => {
    if (location.state?.highlightLessonId) {
      setFocusTopic(location.state);
      setActiveTab('curriculum');
    }
  }, [location.state]);

  // Load progress from backend silently (non-blocking)
  useEffect(() => {
    api.getLearningPath()
      .then(data => {
        if (data && data.overall_progress !== undefined) {
          setOverallProgress(data.overall_progress);
        }
        // Build completed lesson set from returned units
        const done = {};
        if (data && data.units) {
          data.units.forEach(u => {
            (u.modules || []).forEach(m => {
              (m.lessons || []).forEach(l => {
                if (l.status === 'COMPLETED') done[l.id] = true;
              });
            });
          });
        }
        setProgress(done);
      })
      .catch(() => {
        // Backend unavailable - show course structure anyway without progress
      });
  }, []);

  // Build units with live status derived from progress
  const buildUnitsWithStatus = () => {
    let prevUnitDone = true;
    return COURSE_CS101_FE.units.map(unit => {
      let prevModDone = prevUnitDone;
      let allModsDone = true;

      const modules = unit.modules.map(mod => {
        const lessons = (mod.lessons || []).map(les => ({
          ...les,
          status: progress[les.id] ? 'COMPLETED' : (prevModDone ? 'AVAILABLE' : 'LOCKED')
        }));

        const totalLessons = lessons.length;
        const doneLessons = lessons.filter(l => l.status === 'COMPLETED').length;
        const modDone = totalLessons > 0 && doneLessons >= totalLessons;

        if (!modDone) allModsDone = false;

        let status;
        if (modDone) status = 'COMPLETED';
        else if (doneLessons > 0) status = 'IN_PROGRESS';
        else if (prevModDone) status = 'AVAILABLE';
        else status = 'LOCKED';

        prevModDone = modDone;
        return { ...mod, lessons, status, moduleNumber: mod.moduleNumber };
      });

      let unitStatus;
      if (allModsDone) unitStatus = 'COMPLETED';
      else if (modules.some(m => m.status !== 'LOCKED')) unitStatus = 'IN_PROGRESS';
      else if (prevUnitDone) unitStatus = 'AVAILABLE';
      else unitStatus = 'LOCKED';

      prevUnitDone = allModsDone;
      return { ...unit, modules, status: unitStatus };
    });
  };

  const units = buildUnitsWithStatus();

  const tabs = [
    { id: 'curriculum', label: 'Academic Curriculum', icon: BookOpen },
    { id: 'assessment-center', label: 'Assessment Center', icon: Award },
    { id: 'performance', label: 'Gradebook', icon: BarChart2 },
  ];

  return (
    <div className="max-w-6xl mx-auto py-6 space-y-6">
      {/* Course Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-8 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold bg-white/20 px-2.5 py-1 rounded-full tracking-wider">CS101</span>
            <h1 className="text-3xl font-extrabold mt-2">{COURSE_CS101_FE.title}</h1>
            <p className="text-indigo-200 mt-1 text-sm">{COURSE_CS101_FE.subtitle}</p>
            <div className="flex flex-wrap gap-4 mt-4 text-sm text-indigo-100">
              <span className="flex items-center gap-1.5"><GraduationCap size={16} /> {COURSE_CS101_FE.instructor}</span>
              <span className="flex items-center gap-1.5"><Clock size={16} /> {COURSE_CS101_FE.estimatedHours} Hours</span>
              <span className="flex items-center gap-1.5"><BookOpen size={16} /> {COURSE_CS101_FE.totalUnits} Units • {COURSE_CS101_FE.totalModules} Modules</span>
            </div>
          </div>
          <div className="shrink-0 text-center">
            <div className="text-5xl font-black">{overallProgress}%</div>
            <div className="text-indigo-200 text-sm mt-1">Overall Progress</div>
            <div className="w-40 mt-2">
              <ProgressBar progress={overallProgress} colorClass="bg-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 overflow-x-auto">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-3 px-4 sm:px-5 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              activeTab === tab.id
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <tab.icon size={17} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'curriculum' && (
        <AcademicHierarchy
          units={units}
          focusLessonId={focusTopic?.highlightLessonId}
          focusLessonTitle={focusTopic?.highlightLessonTitle}
          focusUnitId={focusTopic?.highlightUnitId}
          focusModuleId={focusTopic?.highlightModuleId}
          onSelectLesson={(unit, mod, les) => navigate(`/lessons/${les.id}`)}
          onSelectQuiz={(unit, mod) => navigate(`/exams/${mod.id.replace('mod-', 'quiz-')}`)}
          onSelectUnitExam={(unit) => navigate(`/exams/${unit.id}-exam`)}
        />
      )}
      {activeTab === 'assessment-center' && (
        <AssessmentCenter
          onStartDiagnostic={() => navigate('/assessment')}
          onStartQuiz={(unit, mod) => navigate(`/exams/${mod.id.replace('mod-', 'quiz-')}`)}
          onStartUnitExam={(unit) => navigate(`/exams/${unit.id}-exam`)}
          onStartFinalExam={() => navigate('/exams/final-cs101')}
          onOpenExam={(examId) => navigate(`/exams/${examId}`)}
          onOpenPortal={() => navigate('/exams')}
        />
      )}
      {activeTab === 'performance' && (
        <AcademicPerformance
          overallMastery={overallProgress}
          knowledgeProfile={{}}
        />
      )}
    </div>
  );
};

export default LearningPath;
