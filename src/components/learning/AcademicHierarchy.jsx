import React, { useState, useEffect, useRef } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import ProgressBar from '../ui/ProgressBar';
import { 
  CheckCircle2, PlayCircle, Lock, RotateCcw, AlertTriangle, 
  ChevronDown, ChevronRight, FileText, HelpCircle, Award, Sparkles 
} from 'lucide-react';

const AcademicHierarchy = ({ 
  units, 
  onSelectLesson, 
  onSelectQuiz, 
  onSelectUnitExam,
  focusLessonId,
  focusLessonTitle,
  focusUnitId,
  focusModuleId
}) => {
  const [expandedUnits, setExpandedUnits] = useState(() => {
    if (focusUnitId) {
      return { [focusUnitId]: true };
    }
    return { 'unit-1': true };
  });
  const hasScrolledRef = useRef(null);

  // Auto-expand ONLY the unit containing the completed/viewed lesson, closing all others
  useEffect(() => {
    let targetUnitId = focusUnitId;
    if (!targetUnitId && focusLessonId && units) {
      for (const u of units) {
        const found = (u.modules || []).some(m => 
          (m.lessons || []).some(l => l.id === focusLessonId)
        );
        if (found) {
          targetUnitId = u.id;
          break;
        }
      }
    }
    if (targetUnitId) {
      // Strictly keep ONLY this unit open and close all other units
      setExpandedUnits({ [targetUnitId]: true });
    }
  }, [focusUnitId, focusLessonId, units]);

  // When unit is expanded and DOM is rendered, smoothly scroll to the focused lesson
  useEffect(() => {
    if (!focusLessonId) return;
    if (hasScrolledRef.current === focusLessonId) return;

    // Small delay to allow react rendering and unit expansion transitions
    const scrollTimer = setTimeout(() => {
      const lessonEl = document.getElementById(`lesson-card-${focusLessonId}`);
      if (lessonEl) {
        lessonEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        hasScrolledRef.current = focusLessonId;
      } else if (focusUnitId) {
        const unitEl = document.getElementById(`unit-card-${focusUnitId}`);
        if (unitEl) {
          unitEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          hasScrolledRef.current = focusLessonId;
        }
      }
    }, 250);

    return () => clearTimeout(scrollTimer);
  }, [focusLessonId, focusUnitId, expandedUnits]);

  const toggleUnit = (unitId) => {
    setExpandedUnits(prev => ({ ...prev, [unitId]: !prev[unitId] }));
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'MASTERED':
      case 'MASTERED_DIAGNOSTIC':
      case 'COMPLETED':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full shadow-2xs">
            <CheckCircle2 size={13} className="text-emerald-600" /> MASTERED
          </span>
        );
      case 'PROFICIENT':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-full shadow-2xs">
            <Award size={13} className="text-teal-600" /> PROFICIENT
          </span>
        );
      case 'DEVELOPING':
      case 'IN_PROGRESS':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-primary bg-primary/10 border border-primary/25 px-2.5 py-1 rounded-full shadow-2xs ring-2 ring-primary/20">
            <PlayCircle size={13} className="text-primary" /> CURRENT
          </span>
        );
      case 'NEEDS_REVIEW':
      case 'NEEDS_ATTENTION':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-full shadow-2xs">
            <AlertTriangle size={13} className="text-rose-600" /> NEEDS ATTENTION
          </span>
        );
      case 'REVIEW':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full shadow-2xs">
            <RotateCcw size={13} className="text-amber-600" /> REVIEW
          </span>
        );
      case 'AVAILABLE':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded-full shadow-2xs">
            <PlayCircle size={13} className="text-indigo-600" /> START
          </span>
        );
      case 'LOCKED':
      default:
        return (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-full">
            <Lock size={13} className="text-slate-400" /> LOCKED
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-main-text">Academic Curriculum Tree</h2>
          <p className="text-sm text-secondary-text">Structured Units, Modules, Lessons, and Formative Assessments</p>
        </div>
        <span className="text-xs font-semibold text-secondary-text bg-white border border-slate-200 px-3 py-1.5 rounded-lg shadow-2xs self-start sm:self-auto">
          6 Units • 23 Modules • Deterministic Progression
        </span>
      </div>

      <div className="space-y-4">
        {units?.map((unit) => {
          const isExpanded = expandedUnits[unit.id];
          const isLocked = unit.status === 'LOCKED';
          const hasFocusLessonInUnit = (unit.modules || []).some(m => 
            (m.lessons || []).some(l => l.id === focusLessonId)
          );
          const isUnitFocused = unit.id === focusUnitId || hasFocusLessonInUnit;

          return (
            <Card 
              key={unit.id} 
              id={`unit-card-${unit.id}`}
              className={`border border-slate-200/90 rounded-2xl ${isLocked ? 'opacity-70 bg-slate-50/50' : 'bg-white'} shadow-sm hover:shadow-md transition-all`}
            >
              {/* Unit Header */}
              <div 
                onClick={() => toggleUnit(unit.id)}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer hover:bg-slate-50/80 rounded-t-2xl transition-colors"
              >
                <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
                  <button className="text-slate-400 hover:text-slate-600 transition-colors shrink-0 mt-1 sm:mt-0">
                    {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                  </button>

                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-sm border shrink-0 ${
                    unit.mastery >= 85 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                    unit.status === 'IN_PROGRESS' ? 'bg-primary/10 text-primary border-primary/20' :
                    'bg-slate-100 text-slate-500 border-slate-200'
                  }`}>
                    U{unit.unitNumber}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base sm:text-lg font-bold text-main-text">Unit {unit.unitNumber}: {unit.title}</h3>
                      {getStatusBadge(unit.status)}
                    </div>
                    <p className="text-xs text-secondary-text mt-0.5 line-clamp-2 sm:truncate max-w-xl">{unit.description}</p>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-4 sm:gap-6 shrink-0">
                  <div className="w-32 hidden sm:block">
                    <div className="flex justify-between text-xs text-secondary-text mb-1">
                      <span>Mastery</span>
                      <span className="font-bold text-main-text">{unit.mastery || 0}%</span>
                    </div>
                    <ProgressBar progress={unit.mastery || 0} colorClass={unit.mastery >= 85 ? 'bg-emerald-500' : 'bg-primary'} />
                  </div>
                  
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectUnitExam(unit);
                    }}
                    disabled={isLocked}
                    className="text-xs font-semibold border-slate-300 text-main-text hover:bg-slate-100"
                  >
                    Unit Exam
                  </Button>
                </div>
              </div>

              {/* Modules & Lessons Drawer */}
              {isExpanded && (
                <div className="border-t border-slate-100 bg-slate-50/60 p-5 space-y-4 rounded-b-2xl">
                  {unit.modules?.map((mod) => {
                    const isModLocked = mod.status === 'LOCKED';
                    const hasFocusLessonInMod = (mod.lessons || []).some(l => l.id === focusLessonId);
                    const isModFocused = mod.id === focusModuleId || hasFocusLessonInMod;

                    return (
                      <div 
                        key={mod.id} 
                        id={`module-card-${mod.id}`}
                        className="bg-white border border-slate-200/90 rounded-xl p-4 shadow-xs"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                          <div className="flex items-center gap-3 flex-wrap">
                            <span className="text-xs font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded uppercase">
                              Mod {unit.unitNumber}.{mod.moduleNumber}
                            </span>
                            <h4 className="font-bold text-main-text text-base">{mod.title}</h4>
                            {getStatusBadge(mod.status)}
                            {mod.recommended && (
                              <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded flex items-center gap-1">
                                <Sparkles size={12} className="text-indigo-600" /> RECOMMENDED
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-2">
                            <Button 
                              size="sm" 
                              variant="secondary"
                              onClick={() => onSelectQuiz(unit, mod)}
                              disabled={isModLocked}
                              className="text-xs border border-slate-200 bg-slate-100 hover:bg-slate-200 text-main-text"
                            >
                              <HelpCircle size={14} className="mr-1 text-primary" /> Module Quiz
                            </Button>
                          </div>
                        </div>

                        {/* Lessons List */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-3 border-t border-slate-100">
                          {mod.lessons?.map((les) => {
                            const isLessonFocused = focusLessonId === les.id;
                            const isLessonCompleted = les.status === 'COMPLETED';

                            return (
                              <div 
                                key={les.id}
                                id={`lesson-card-${les.id}`}
                                onClick={() => !isModLocked && onSelectLesson(unit, mod, les)}
                                className={`p-3.5 rounded-xl border flex items-center justify-between transition-all duration-300 ${
                                  isModLocked 
                                    ? 'bg-slate-50 text-slate-400 border-slate-200/80 cursor-not-allowed' 
                                    : isLessonFocused
                                      ? 'bg-gradient-to-r from-primary/10 via-indigo-50/70 to-purple-50/70 border-primary ring-2 ring-primary ring-offset-2 shadow-md cursor-pointer'
                                      : isLessonCompleted
                                        ? 'bg-white hover:bg-emerald-50/30 border-slate-200 hover:border-emerald-300 text-main-text shadow-2xs hover:shadow-xs cursor-pointer group'
                                        : 'bg-white hover:bg-slate-50/80 border-slate-200 hover:border-primary/50 text-main-text shadow-2xs hover:shadow-xs cursor-pointer group'
                                }`}
                              >
                                <div className="flex items-center gap-3 min-w-0 pr-2">
                                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                                    isModLocked 
                                      ? 'bg-slate-100 text-slate-400' 
                                      : isLessonCompleted
                                        ? 'bg-emerald-100 text-emerald-700'
                                        : isLessonFocused
                                          ? 'bg-primary text-white shadow-xs'
                                          : 'bg-primary/10 text-primary'
                                  }`}>
                                    {isLessonCompleted ? <CheckCircle2 size={16} /> : <FileText size={16} />}
                                  </div>
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                      <span className={`text-sm font-semibold truncate ${
                                        isModLocked ? 'text-slate-400' : isLessonFocused ? 'text-primary font-bold' : 'text-main-text'
                                      }`}>
                                        {les.title}
                                      </span>
                                      {isLessonCompleted && (
                                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                                          Done ✓
                                        </span>
                                      )}
                                    </div>
                                    {les.objective && (
                                      <p className="text-xs text-secondary-text truncate mt-0.5">{les.objective}</p>
                                    )}
                                  </div>
                                </div>

                                {!isModLocked && (
                                  <div className="shrink-0 pl-2">
                                    {isLessonCompleted ? (
                                      <span className="text-xs font-bold text-emerald-700 group-hover:text-emerald-800 transition-colors">
                                        Review →
                                      </span>
                                    ) : isLessonFocused ? (
                                      <span className="text-xs font-bold text-white bg-primary hover:bg-primary-dark px-2.5 py-1 rounded-lg transition-colors shadow-2xs">
                                        Resume →
                                      </span>
                                    ) : (
                                      <span className="text-xs font-bold text-primary group-hover:translate-x-0.5 transition-transform">
                                        Start Lesson →
                                      </span>
                                    )}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default AcademicHierarchy;
