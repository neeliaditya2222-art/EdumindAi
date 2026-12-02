import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import LandingPage from './pages/LandingPage';
import StudentDashboard from './pages/StudentDashboard';
import Assessment from './pages/Assessment';
import LearningPath from './pages/LearningPath';
import LessonView from './pages/LessonView';
import AITutor from './pages/AITutor';
import Progress from './pages/Progress';
import TeacherDashboard from './pages/TeacherDashboard';
import PersonalizationDemo from './pages/PersonalizationDemo';
import ExamPortal from './pages/ExamPortal';
import ExamInstructions from './pages/ExamInstructions';
import ExamInterface from './pages/ExamInterface';
import ExamResult from './pages/ExamResult';
import AcademicRecord from './pages/AcademicRecord';
import CodingPractice from './pages/CodingPractice';
import Login from './pages/Login';
import Signup from './pages/Signup';

import { AuthProvider } from './context/AuthContext';
import { StudentLearningProvider } from './context/StudentLearningContext';
import { SidebarProvider } from './context/SidebarContext';
import StudentRoute from './components/StudentRoute';
import TeacherRoute from './components/TeacherRoute';

function App() {
  return (
    <AuthProvider>
      <StudentLearningProvider>
        <SidebarProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Auth Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />

              {/* Layout Wraps Main App */}
              <Route path="/" element={<Layout />}>
                <Route index element={<LandingPage />} />
                
                {/* Personalization Demo Routes (Public) */}
                <Route path="demo" element={<PersonalizationDemo />} />
                <Route path="personalization-demo" element={<Navigate to="/demo" replace />} />

                {/* Student Only Routes */}
                <Route path="dashboard" element={
                <StudentRoute>
                  <StudentDashboard />
                </StudentRoute>
              } />
              <Route path="assessment" element={
                <StudentRoute>
                  <Assessment />
                </StudentRoute>
              } />
              <Route path="learning-path" element={
                <StudentRoute>
                  <LearningPath />
                </StudentRoute>
              } />
              <Route path="lessons/:lessonId" element={
                <StudentRoute>
                  <LessonView />
                </StudentRoute>
              } />
              <Route path="ai-tutor" element={
                <StudentRoute>
                  <AITutor />
                </StudentRoute>
              } />
              <Route path="progress" element={
                <StudentRoute>
                  <Progress />
                </StudentRoute>
              } />
              
              {/* New Exam System & Academic Record Routes */}
              <Route path="exams" element={
                <StudentRoute>
                  <ExamPortal />
                </StudentRoute>
              } />
              <Route path="exams/:examId" element={
                <StudentRoute>
                  <ExamInstructions />
                </StudentRoute>
              } />
              <Route path="exams/:examId/attempt/:attemptId" element={
                <StudentRoute>
                  <ExamInterface />
                </StudentRoute>
              } />
              <Route path="exams/:attemptId/result" element={
                <StudentRoute>
                  <ExamResult />
                </StudentRoute>
              } />
              <Route path="academic-record" element={
                <StudentRoute>
                  <AcademicRecord />
                </StudentRoute>
              } />
              <Route path="coding-practice" element={
                <StudentRoute>
                  <CodingPractice />
                </StudentRoute>
              } />

              {/* Teacher Only Route */}
              <Route path="teacher" element={
                <TeacherRoute>
                  <TeacherDashboard />
                </TeacherRoute>
              } />
            </Route>
          </Routes>
        </BrowserRouter>
        </SidebarProvider>
      </StudentLearningProvider>
    </AuthProvider>
  );
}

export default App;
