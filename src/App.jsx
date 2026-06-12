import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './contexts/ToastContext';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import ResetPassword from './pages/auth/ResetPassword';
import DashboardLayout from './layouts/DashboardLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import StudentDashboard from './pages/student/StudentDashboard';
import ParentDashboard from './pages/parent/ParentDashboard';
import { LayoutDashboard, Users, BookOpen, Settings, FileText, CalendarDays, CreditCard, MessageSquare } from 'lucide-react';
import { mockUsers } from './utils/mockData';
import { getSessionUser } from './utils/dataStore';

const adminLinks = [
  { path: '/admin', label: 'Dashboard Overview', icon: LayoutDashboard },
  { path: '/admin/students', label: 'Manage Students', icon: Users },
  { path: '/admin/teachers', label: 'Manage Teachers', icon: Users },
  { path: '/admin/classes', label: 'Manage Classes', icon: BookOpen },
  { path: '/admin/settings', label: 'System Settings', icon: Settings },
];

const teacherLinks = [
  { path: '/teacher', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/teacher/classes', label: 'My Classes', icon: BookOpen },
  { path: '/teacher/attendance', label: 'Attendance', icon: Users },
  { path: '/teacher/results', label: 'Upload Results', icon: FileText },
];

const studentLinks = [
  { path: '/student', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/student/results', label: 'My Results', icon: FileText },
  { path: '/student/timetable', label: 'Timetable', icon: CalendarDays },
  { path: '/student/assignments', label: 'Assignments', icon: BookOpen },
];

const parentLinks = [
  { path: '/parent', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/parent/results', label: 'Child\'s Results', icon: FileText },
  { path: '/parent/attendance', label: 'Attendance', icon: CalendarDays },
  { path: '/parent/fees', label: 'Pay Fees', icon: CreditCard },
  { path: '/parent/messages', label: 'Messages', icon: MessageSquare },
];

const App = () => {
  const sessionUser = getSessionUser();

  return (
    <ToastProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<DashboardLayout links={adminLinks} userRole="Admin" userName={sessionUser?.role === 'Admin' ? sessionUser.name : mockUsers.admin.name} pageTitle="Admin Dashboard" />}>
            <Route index element={<AdminDashboard />} />
            {/* Placeholder routes for pitch */}
            <Route path="students" element={<div style={{ color: 'var(--color-slate-400)' }}>Manage Students View Coming Soon</div>} />
            <Route path="teachers" element={<div style={{ color: 'var(--color-slate-400)' }}>Manage Teachers View Coming Soon</div>} />
            <Route path="classes" element={<div style={{ color: 'var(--color-slate-400)' }}>Manage Classes View Coming Soon</div>} />
            <Route path="settings" element={<div style={{ color: 'var(--color-slate-400)' }}>Settings View Coming Soon</div>} />
          </Route>

          {/* Teacher Routes */}
          <Route path="/teacher" element={<DashboardLayout links={teacherLinks} userRole="Teacher" userName={sessionUser?.role === 'Teacher' ? sessionUser.name : mockUsers.teacher.name} pageTitle="Teacher Dashboard" />}>
            <Route index element={<TeacherDashboard />} />
            <Route path="classes" element={<div style={{ color: 'var(--color-slate-400)' }}>Classes View Coming Soon</div>} />
            <Route path="attendance" element={<div style={{ color: 'var(--color-slate-400)' }}>Attendance View Coming Soon</div>} />
            <Route path="results" element={<div style={{ color: 'var(--color-slate-400)' }}>Results View Coming Soon</div>} />
          </Route>

          {/* Student Routes */}
          <Route path="/student" element={<DashboardLayout links={studentLinks} userRole="Student" userName={sessionUser?.role === 'Student' ? sessionUser.name : mockUsers.student.name} pageTitle="Student Dashboard" />}>
            <Route index element={<StudentDashboard />} />
            <Route path="results" element={<div style={{ color: 'var(--color-slate-400)' }}>Results View Coming Soon</div>} />
            <Route path="timetable" element={<div style={{ color: 'var(--color-slate-400)' }}>Timetable View Coming Soon</div>} />
            <Route path="assignments" element={<div style={{ color: 'var(--color-slate-400)' }}>Assignments View Coming Soon</div>} />
          </Route>

          {/* Parent Routes */}
          <Route path="/parent" element={<DashboardLayout links={parentLinks} userRole="Parent" userName={sessionUser?.role === 'Parent' ? sessionUser.name : mockUsers.parent.name} pageTitle="Parent Dashboard" />}>
            <Route index element={<ParentDashboard />} />
            <Route path="results" element={<div style={{ color: 'var(--color-slate-400)' }}>Results View Coming Soon</div>} />
            <Route path="attendance" element={<div style={{ color: 'var(--color-slate-400)' }}>Attendance View Coming Soon</div>} />
            <Route path="fees" element={<div style={{ color: 'var(--color-slate-400)' }}>Fees View Coming Soon</div>} />
            <Route path="messages" element={<div style={{ color: 'var(--color-slate-400)' }}>Messages View Coming Soon</div>} />
          </Route>

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </ToastProvider>
  );
};

export default App;
