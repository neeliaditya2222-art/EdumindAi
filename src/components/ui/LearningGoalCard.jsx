import React, { useState, useEffect } from 'react';
import Card from './Card';
import Button from './Button';
import ProgressBar from './ProgressBar';
import { Target, Flag, Edit3, Check, Loader2 } from 'lucide-react';
import * as api from '../../services/api';

const LearningGoalCard = () => {
  const [goalData, setGoalData] = useState({
    goal: "Master Python Loops & Functions",
    target_topic: "Loops",
    target_mastery: 80
  });
  const [isEditing, setIsEditing] = useState(false);
  const [newGoal, setNewGoal] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchGoal = async () => {
      try {
        const res = await api.getGoal();
        if (res && res.goal) {
          setGoalData(res);
        }
      } catch (e) {
        console.warn("Could not fetch goal", e);
      }
    };
    fetchGoal();
  }, []);

  const handleSave = async () => {
    if (!newGoal.trim()) return;
    setSaving(true);
    try {
      const res = await api.setGoal(newGoal, goalData.target_topic, 80);
      setGoalData(res);
      setIsEditing(false);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="bg-white border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-primary font-bold">
          <Flag size={20} />
          <span>Active Learning Goal</span>
        </div>
        <button 
          onClick={() => { setIsEditing(!isEditing); setNewGoal(goalData.goal); }}
          className="text-xs text-secondary-text hover:text-primary flex items-center gap-1 font-medium"
        >
          <Edit3 size={14} /> {isEditing ? 'Cancel' : 'Edit Goal'}
        </button>
      </div>

      {isEditing ? (
        <div className="space-y-3">
          <input 
            type="text"
            value={newGoal}
            onChange={(e) => setNewGoal(e.target.value)}
            placeholder="e.g. Master Python Loops"
            className="w-full px-3 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <Button size="sm" onClick={handleSave} disabled={saving} className="w-full justify-center">
            {saving ? <Loader2 size={16} className="animate-spin mr-1" /> : <Check size={16} className="mr-1" />}
            Save Goal
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          <h3 className="font-bold text-main-text text-base">{goalData.goal}</h3>
          <div>
            <div className="flex justify-between text-xs font-semibold text-secondary-text mb-1">
              <span>Target: {goalData.target_topic} ({goalData.target_mastery}%)</span>
              <span>Progress: 65%</span>
            </div>
            <ProgressBar progress={65} colorClass="bg-primary" />
          </div>
        </div>
      )}
    </Card>
  );
};

export default LearningGoalCard;
