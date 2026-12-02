import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import Card from '../components/ui/Card';
import StatCard from '../components/ui/StatCard';
import { progressData } from '../data/mockData'; // keep static mock for charts that aren't dynamic yet
import { useStudentLearning } from '../context/StudentLearningContext';
import { TrendingUp, Target, BrainCircuit, Activity, Lightbulb, Loader2, AlertTriangle } from 'lucide-react';

const Progress = () => {
  const { overallMastery, learningStreak, questionsSolved, knowledgeProfile, isLoading, isBackendConnected } = useStudentLearning();

  // Transform knowledgeProfile data for RadarChart
  const radarData = knowledgeProfile.map(item => ({
    subject: item.topic,
    A: item.mastery || item.accuracy,
    fullMark: 100,
  }));

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-primary">
        <Loader2 size={48} className="animate-spin mb-4" />
        <p className="font-medium text-lg">Loading your progress...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-10">
      {!isBackendConnected && (
        <div className="bg-warning/10 border-l-4 border-warning p-4 rounded-r-lg flex items-start gap-3">
          <AlertTriangle className="text-warning shrink-0 mt-0.5" size={20} />
          <div>
            <h3 className="font-bold text-warning-dark">Offline Mode</h3>
            <p className="text-sm text-warning-dark/80">Viewing local data.</p>
          </div>
        </div>
      )}
      <div>
        <h1 className="text-3xl font-bold text-main-text mb-2">Your Progress</h1>
        <p className="text-secondary-text">Detailed analytics of your learning journey.</p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Overall Mastery" value={`${overallMastery}%`} icon={TrophyIcon} trend="up" trendValue="2" />
        <StatCard title="Learning Streak" value={`${learningStreak} days`} icon={FlameIcon} />
        <StatCard title="Questions Solved" value={questionsSolved} icon={Target} />
        <StatCard title="Current Accuracy" value={`${Math.max(overallMastery, 0)}%`} icon={Activity} trend="up" trendValue="5" />
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Weekly Accuracy Chart */}
        <Card>
          <h2 className="text-xl font-bold text-main-text mb-6">Weekly Learning Activity & Accuracy</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={progressData.weeklyAccuracy} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAccuracy" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
                  formatter={(value) => [`${value}%`, 'Accuracy']}
                />
                <Area type="monotone" dataKey="accuracy" stroke="#6366F1" strokeWidth={3} fillOpacity={1} fill="url(#colorAccuracy)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Topic Performance Radar */}
        <Card>
          <h2 className="text-xl font-bold text-main-text mb-6">Topic Performance Profile</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748B', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Mastery" dataKey="A" stroke="#6366F1" strokeWidth={2} fill="#6366F1" fillOpacity={0.4} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Learning Insights */}
      <div>
        <h2 className="text-xl font-bold text-main-text mb-4">Learning Insights</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {progressData.insights.map((insight, idx) => (
            <Card key={idx} className="bg-gradient-to-br from-primary/5 to-purple-500/5 border border-primary/10">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-primary/10 text-primary rounded-full shrink-0">
                  <Lightbulb size={20} />
                </div>
                <p className="text-main-text font-medium text-sm pt-1">{insight}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

// Helper components for missing imports
const TrophyIcon = (props) => <TrendingUp {...props} />;
const FlameIcon = (props) => <Activity {...props} />;

export default Progress;
