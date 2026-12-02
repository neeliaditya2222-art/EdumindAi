import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { BrainCircuit, Mail, Lock, User, Key, AlertCircle, Loader2, GraduationCap, School } from 'lucide-react';

const formatFirebaseSignupError = (err) => {
  const code = err?.code || '';
  if (code === 'auth/email-already-in-use') return 'An account with this email already exists.';
  if (code === 'auth/invalid-email') return 'Please enter a valid email address.';
  if (code === 'auth/weak-password') return 'Password must be at least 6 characters.';
  if (code === 'auth/popup-closed-by-user') return 'Google sign-up popup was closed before completing.';
  return err?.message || 'Failed to create account.';
};

const Signup = () => {
  const navigate = useNavigate();
  const { signup, loginWithGoogle } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('student');
  const [teacherCode, setTeacherCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all required fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (role === 'teacher' && teacherCode !== 'EDUMIND-TEACHER') {
      setError('Invalid teacher invitation code. Use EDUMIND-TEACHER for demo.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      await signup(email, password, name, role, teacherCode);
      if (role === 'teacher') {
        navigate('/teacher');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      console.error(err);
      setError(formatFirebaseSignupError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setError('');
    setLoading(true);
    try {
      const signedIn = await loginWithGoogle();
      navigate(signedIn?.role === 'teacher' ? '/teacher' : '/dashboard');
    } catch (err) {
      console.error(err);
      setError(formatFirebaseSignupError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-purple-600 flex items-center justify-center text-white font-bold shadow-md">
              <BrainCircuit size={24} />
            </div>
            <span className="font-bold text-2xl text-main-text">EduMind AI</span>
          </div>
          <h2 className="mt-4 text-3xl font-bold text-main-text">Create an account</h2>
          <p className="mt-2 text-sm text-secondary-text">Start your adaptive Python learning journey</p>
        </div>

        {/* Card Form */}
        <Card className="p-8 shadow-xl border-gray-100">
          {error && (
            <div className="mb-6 p-4 bg-error/10 border border-error/20 rounded-xl flex items-center gap-3 text-error text-sm">
              <AlertCircle size={18} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-main-text mb-2">I am a...</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  className={`p-3 rounded-xl border flex items-center justify-center gap-2 font-medium transition-all ${
                    role === 'student'
                      ? 'border-primary bg-primary/10 text-primary ring-2 ring-primary/20'
                      : 'border-gray-200 text-secondary-text hover:bg-gray-50'
                  }`}
                >
                  <GraduationCap size={18} />
                  <span>Student</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRole('teacher')}
                  className={`p-3 rounded-xl border flex items-center justify-center gap-2 font-medium transition-all ${
                    role === 'teacher'
                      ? 'border-purple-600 bg-purple-50 text-purple-700 ring-2 ring-purple-500/20'
                      : 'border-gray-200 text-secondary-text hover:bg-gray-50'
                  }`}
                >
                  <School size={18} />
                  <span>Teacher</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-main-text mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 text-gray-400" size={18} />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivers"
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-main-text"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-main-text mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 text-gray-400" size={18} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-main-text"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-main-text mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 text-gray-400" size={18} />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-main-text"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-main-text mb-2">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 text-gray-400" size={18} />
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-main-text"
                />
              </div>
            </div>

            {role === 'teacher' && (
              <div className="animate-in fade-in slide-in-from-top-2">
                <label className="block text-sm font-medium text-main-text mb-2 flex items-center justify-between">
                  <span>Teacher Invitation Code</span>
                  <span className="text-xs text-purple-600 font-normal">Use: EDUMIND-TEACHER</span>
                </label>
                <div className="relative">
                  <Key className="absolute left-3.5 top-3.5 text-purple-400" size={18} />
                  <input
                    type="text"
                    required={role === 'teacher'}
                    value={teacherCode}
                    onChange={(e) => setTeacherCode(e.target.value)}
                    placeholder="EDUMIND-TEACHER"
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 transition-all text-main-text bg-purple-50/30"
                  />
                </div>
              </div>
            )}

            <Button
              type="submit"
              size="lg"
              className="w-full justify-center py-3 text-base shadow-lg shadow-primary/25 mt-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 size={20} className="animate-spin mr-2" />
                  Creating your account...
                </>
              ) : (
                'Create Account'
              )}
            </Button>
          </form>
        </Card>

        {/* Footer Link */}
        <p className="text-center text-sm text-secondary-text">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-primary hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
