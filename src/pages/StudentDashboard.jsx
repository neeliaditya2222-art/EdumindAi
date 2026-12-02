import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import StatCard from '../components/ui/StatCard';
import ProgressBar from '../components/ui/ProgressBar';
import Button from '../components/ui/Button';
import LearningRecommendation from '../components/ui/LearningRecommendation';
import LearningGoalCard from '../components/ui/LearningGoalCard';
import PersonalizedInsightCard from '../components/ui/PersonalizedInsightCard';
import { useStudentLearning } from '../context/StudentLearningContext';
import { useAuth } from '../context/AuthContext';
import {
  Trophy, Target, BookOpen, Clock, BrainCircuit, Loader2,
  AlertTriangle, Shield, ChevronRight, Code2, CheckCircle2, RefreshCw
} from 'lucide-react';
import * as api from '../services/api';

const getTimeGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

const StudentDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    overallMastery: ctxMastery,
    questionsSolved: ctxSolved,
    topicsMastered: ctxTopicsMastered,
    totalTopics: ctxTotalTopics,
    knowledgeProfile: ctxProfile,
    weakTopics,
    isLoading,
    isBackendConnected
  } = useStudentLearning();

  const [insights, setInsights] = useState([]);
  const [availableExams, setAvailableExams] = useState([]);
  const [examStats, setExamStats] = useState({ passed: 0, total: 32 });
  const [codingStats, setCodingStats] = useState({ solved: 0, total: 103 });
  const [courseLive, setCourseLive] = useState({
    overallProgress: 0,
    lessonsCompleted: 0,
    totalLessons: 23,
    unitTitle: 'Unit 1: Python Fundamentals & Core Data Types',
    moduleTitle: 'Introduction, Environment & Standard I/O',
    nextLessonId: 'les-1-1-1',
    nextLessonTitle: 'Python Execution, Comments & I/O Basics',
  });
  const [liveProfile, setLiveProfile] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const loadDashboardData = async () => {
    setRefreshing(true);
    try {
      const [insightsRes, examsRes, lpRes, codingRes, kpRes] = await Promise.allSettled([
        api.getInsights(),
        api.getExams(),
        api.getLearningPath(),
        api.getCodingPracticeProblems(),
        api.getKnowledgeProfile(),
      ]);

      if (insightsRes.status === 'fulfilled' && insightsRes.value?.insights) {
        setInsights(insightsRes.value.insights);
      }

      if (examsRes.status === 'fulfilled' && Array.isArray(examsRes.value)) {
        const list = examsRes.value;
        setAvailableExams(list.filter(e => e.status === 'ELIGIBLE' || e.status === 'IN_PROGRESS'));
        setExamStats({
          passed: list.filter(e => e.status === 'PASSED').length,
          total: list.length,
        });
      }

      if (codingRes.status === 'fulfilled' && codingRes.value) {
        setCodingStats({
          solved: codingRes.value.solved_count || 0,
          total: codingRes.value.total || 103,
        });
      }

      if (kpRes.status === 'fulfilled' && kpRes.value?.topics) {
        const topicsObj = kpRes.value.topics;
        const entries = Object.entries(topicsObj).map(([topic, s]) => ({
          topic,
          accuracy: s.accuracy ?? s.mastery ?? 0,
          attempted: s.attempted || 0,
          status: s.status || 'IN_PROGRESS',
        }));
        if (entries.length > 0) {
          setLiveProfile({
            topics: entries,
            overallMastery: kpRes.value.overall_mastery ?? Math.round(entries.reduce((a, b) => a + b.accuracy, 0) / entries.length),
            questionsSolved: entries.reduce((a, b) => a + b.attempted, 0),
            topicsMastered: entries.filter(t => t.status === 'MASTERED').length,
            totalTopics: entries.length,
          });
        }
      }

      if (lpRes.status === 'fulfilled' && lpRes.value?.units) {
        const units = lpRes.value.units;
        let doneCount = 0;
        let totalCount = 0;
        let nextTarget = null;

        for (const u of units) {
          for (const m of (u.modules || [])) {
            for (const l of (m.lessons || [])) {
              totalCount++;
              if (l.status === 'COMPLETED') {
                doneCount++;
              } else if (!nextTarget) {
                nextTarget = {
                  unitTitle: `Unit ${u.unit_number || u.unitNumber || ''}: ${u.title}`,
                  moduleTitle: m.title,
                  nextLessonId: l.id,
                  nextLessonTitle: l.title,
                };
              }
            }
          }
        }

        setCourseLive({
          overallProgress: lpRes.value.overall_progress ?? (totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0),
          lessonsCompleted: doneCount,
          totalLessons: totalCount || 23,
          unitTitle: nextTarget ? nextTarget.unitTitle : 'All 6 Units Completed!',
          moduleTitle: nextTarget ? nextTarget.moduleTitle : 'Course Curriculum Mastered',
          nextLessonId: nextTarget ? nextTarget.nextLessonId : null,
          nextLessonTitle: nextTarget ? nextTarget.nextLessonTitle : 'Review or take Final Examination',
        });
      }
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-primary">
        <Loader2 size={48} className="animate-spin mb-4" />
        <p className="font-medium text-lg">Loading your learning profile...</p>
      </div>
    );
  }

  const displayProfile = liveProfile?.topics || ctxProfile;
  const displayMastery = liveProfile ? liveProfile.overallMastery : ctxMastery;
  const displaySolved = liveProfile ? liveProfile.questionsSolved : ctxSolved;
  const displayMastered = liveProfile ? liveProfile.topicsMastered : ctxTopicsMastered;
  const displayTotalTopics = liveProfile ? liveProfile.totalTopics : (ctxTotalTopics || 23);

  const currentTopic = weakTopics.length > 0
    ? weakTopics[0]
    : (displayProfile[0] || { topic: courseLive.moduleTitle, accuracy: displayMastery || 0 });

  return (
    <div className="space-y-8 pb-10">
      {!isBackendConnected && (
        <div className="bg-warning/10 border-l-4 border-warning p-4 rounded-r-lg flex items-start gap-3">
          <AlertTriangle className="text-warning shrink-0 mt-0.5" size={20} />
          <div>
            <h3 className="font-bold text-warning-dark">Offline Mode</h3>
            <p className="text-sm text-warning-dark/80">We couldn't connect to the cloud database. You are viewing locally cached data.</p>
          </div>
        </div>
      )}

      {/* Welcome Section */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-main-text mb-1">
            {getTimeGreeting()}, {user?.name || 'Student'} 👋
          </h1>
          <p className="text-secondary-text">Live progress across your CS101 Python curriculum, coding practice, and exams.</p>
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={loadDashboardData}
          disabled={refreshing}
          className="border-slate-200 text-secondary-text hover:text-primary font-semibold shrink-0"
        >
          <RefreshCw size={14} className={`mr-1.5 ${refreshing ? 'animate-spin' : ''}`} /> Refresh
        </Button>
      </div>

      {/* Live Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Course Progress"
          value={`${courseLive.lessonsCompleted}/${courseLive.totalLessons}`}
          icon={BookOpen}
          trend="up"
          trendValue={`${courseLive.overallProgress}%`}
        />
        <StatCard
          title="Overall Mastery"
          value={`${displayMastery}%`}
          icon={Trophy}
          trend={displayMastery >= 50 ? 'up' : 'down'}
          trendValue={`${displayMastered}/${displayTotalTopics} topics`}
        />
        <StatCard
          title="Coding Practice"
          value={`${codingStats.solved}/${codingStats.total}`}
          icon={Code2}
        />
        <StatCard
          title="Exams Passed"
          value={`${examStats.passed}/${examStats.total}`}
          icon={CheckCircle2}
        />
      </div>

      {/* Live Current Focus Hero Banner */}
      <Card className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 text-white p-6 rounded-2xl shadow-xl border-none">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-primary/30 text-primary-light text-xs font-mono font-bold px-2.5 py-0.5 rounded-full uppercase">
                ACADEMIC COURSE CS101
              </span>
              <span className="text-xs text-slate-300">{courseLive.unitTitle}</span>
            </div>
            <h3 className="text-xl font-extrabold text-white">
              Current Focus: {courseLive.moduleTitle}
            </h3>
            <p className="text-xs text-slate-300">
              Next Lesson: {courseLive.nextLessonTitle} ({courseLive.overallProgress}% course complete)
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button
              variant="outline"
              onClick={() => navigate('/coding-practice')}
              className="bg-white/10 hover:bg-white/20 text-white border-white/20 font-bold"
            >
              <Code2 size={16} className="mr-1.5" /> Coding Practice
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/exams')}
              className="bg-white/10 hover:bg-white/20 text-white border-white/20 font-bold"
            >
              <Shield size={16} className="mr-1.5" /> Exam Portal
            </Button>
            <Button
              onClick={() => navigate(courseLive.nextLessonId ? `/lessons/${courseLive.nextLessonId}` : '/learning-path')}
              className="bg-primary hover:bg-primary-dark font-bold"
            >
              {courseLive.nextLessonId ? 'Resume Lesson →' : 'View Curriculum →'}
            </Button>
          </div>
        </div>
      </Card>

      <LearningRecommendation weakTopic={currentTopic.topic} accuracy={currentTopic.accuracy ?? 0} />

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-8">
          {/* AI Learning Insights */}
          {insights.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-main-text flex items-center gap-2">
                <BrainCircuit className="text-primary" /> Personalized AI Insights
              </h2>
              <div className="grid gap-3">
                {insights.map((insight, idx) => (
                  <PersonalizedInsightCard key={idx} insight={insight} index={idx} />
                ))}
              </div>
            </div>
          )}

          {/* Your Knowledge Profile */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-main-text">Your Knowledge Profile</h2>
              <span className="text-xs font-semibold text-secondary-text">
                {displaySolved} questions solved
              </span>
            </div>
            <Card>
              {displayProfile.length === 0 ? (
                <div className="text-center py-8 text-secondary-text">
                  <BrainCircuit className="mx-auto mb-3 opacity-20" size={48} />
                  <p>Take an exam or assessment to build your live knowledge profile.</p>
                  <Button className="mt-4" onClick={() => navigate('/exams')}>Go to Exam Portal</Button>
                </div>
              ) : (
                <div className="space-y-6">
                  {displayProfile.map((topic, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="w-1/3">
                        <p className="font-medium text-main-text text-sm">{topic.topic}</p>
                      </div>
                      <div className="flex-1">
                        <ProgressBar
                          progress={topic.accuracy}
                          colorClass={
                            topic.status === 'MASTERED' ? 'bg-success' :
                            topic.status === 'NEEDS_REVIEW' || topic.status === 'WEAK' ? 'bg-error' :
                            topic.status === 'NEEDS_PRACTICE' ? 'bg-warning' : 'bg-primary'
                          }
                        />
                      </div>
                      <div className="w-12 text-right flex flex-col items-end">
                        <span className="text-sm font-bold text-secondary-text">{topic.accuracy}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="space-y-8">
          {/* Active Goal */}
          <LearningGoalCard />

          {/* Live Coding Practice Card */}
          <Card className="p-5 border border-slate-200 bg-white space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-main-text flex items-center gap-2">
                <Code2 size={18} className="text-primary" /> Coding Practice
              </h3>
              <span className="text-xs font-bold text-emerald-600">
                {codingStats.solved}/{codingStats.total} Solved
              </span>
            </div>
            <ProgressBar
              progress={codingStats.total > 0 ? Math.round((codingStats.solved / codingStats.total) * 100) : 0}
              colorClass="bg-emerald-500"
            />
            <p className="text-xs text-secondary-text">
              Practice Python problems across all 23 topics without topic hints.
            </p>
            <Button
              size="sm"
              onClick={() => navigate('/coding-practice')}
              className="w-full justify-center bg-primary/10 hover:bg-primary/20 text-primary font-bold"
            >
              Open Coding Practice →
            </Button>
          </Card>

          {/* Exam Portal Quick Access */}
          <Card className="p-5 border border-slate-200 bg-white space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-main-text flex items-center gap-2">
                <Shield size={18} className="text-primary" /> Exam Portal
              </h3>
              <button
                onClick={() => navigate('/exams')}
                className="text-xs font-bold text-primary hover:underline flex items-center gap-0.5"
              >
                View All <ChevronRight size={14} />
              </button>
            </div>

            {availableExams.length > 0 ? (
              <div className="space-y-2.5">
                {availableExams.slice(0, 3).map((ex) => (
                  <div
                    key={ex.exam_id}
                    onClick={() => navigate(`/exams/${ex.exam_id}`)}
                    className="p-3 rounded-xl border border-slate-200 hover:border-primary/40 hover:bg-primary/5 transition-all cursor-pointer flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-main-text truncate">{ex.title}</p>
                      <p className="text-[11px] text-secondary-text mt-0.5">
                        {ex.total_questions} Q • {ex.duration_minutes} min
                      </p>
                    </div>
                    <span className="text-[11px] font-bold text-primary shrink-0">
                      {ex.status === 'IN_PROGRESS' ? 'Resume' : 'Start →'}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-secondary-text">
                Access module quizzes, unit exams, mid-term, and final examinations.
              </p>
            )}

            <Button
              size="sm"
              onClick={() => navigate('/exams')}
              className="w-full justify-center bg-primary/10 hover:bg-primary/20 text-primary font-bold"
            >
              Open Exam Portal →
            </Button>
          </Card>

          <div>
            <h2 className="text-xl font-bold text-main-text mb-4">Recommended For You</h2>
            <div className="space-y-4">
              {weakTopics.length > 0 ? (
                weakTopics.map((topic, idx) => (
                  <Card key={idx} className="hover:-translate-y-1 transition-transform cursor-pointer border hover:border-primary/50 group" onClick={() => navigate('/exams')}>
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-orange-100 text-orange-600">
                        <Target size={20} />
                      </div>
                      <div>
                        <h3 className="font-medium text-main-text group-hover:text-primary transition-colors">Practice {topic.topic}</h3>
                        <p className="text-sm text-secondary-text flex items-center gap-1 mt-1">
                          <Clock size={14} /> Improve {topic.accuracy}% accuracy
                        </p>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <Card className="hover:-translate-y-1 transition-transform cursor-pointer border hover:border-primary/50 group" onClick={() => navigate(courseLive.nextLessonId ? `/lessons/${courseLive.nextLessonId}` : '/coding-practice')}>
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-blue-100 text-blue-600">
                      <BookOpen size={20} />
                    </div>
                    <div>
                      <h3 className="font-medium text-main-text group-hover:text-primary transition-colors">
                        {courseLive.nextLessonId ? `Continue: ${courseLive.nextLessonTitle}` : 'Practice Coding Challenges'}
                      </h3>
                      <p className="text-sm text-secondary-text flex items-center gap-1 mt-1">
                        <Clock size={14} /> {courseLive.overallProgress}% completed
                      </p>
                    </div>
                  </div>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
