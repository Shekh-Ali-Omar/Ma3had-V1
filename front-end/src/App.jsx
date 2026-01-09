import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProfileCompletionModal from './components/ProfileCompletionModal';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import Library from './pages/Library';
import Recordings from './pages/Recordings';
import Live from './pages/Live';
import Contact from './pages/Contact';
import Login from './pages/Auth/Login';
import SignUp from './pages/Auth/SignUp';
import StudentDashboard from './pages/Profile/StudentDashboard';
import TeacherDashboard from './pages/Profile/TeacherDashboard';
import AdminDashboard from './pages/Profile/AdminDashboard';
import CoursePlaylist from './pages/CoursePlaylist';
import TestPage from './pages/TestPage';
import ProgressPage from './pages/ProgressPage';

// Admin Pages
import AdminUsers from './pages/Profile/Admin/Users';
import AdminCourses from './pages/Profile/Admin/Courses';
import AdminLessons from './pages/Profile/Admin/Lessons';
import AdminBooks from './pages/Profile/Admin/Books';
import AdminTests from './pages/Profile/Admin/Tests';
import AdminNotifications from './pages/Profile/Admin/Notifications';
import SendNotification from './pages/Profile/Admin/SendNotification';
import SentNotifications from './pages/Profile/Admin/SentNotifications';
import AdminSettings from './pages/Profile/Admin/Settings';
import AdminProfile from './pages/Profile/Admin/Profile';

// Teacher Pages
import TeacherCourses from './pages/Profile/Teacher/Courses';
import TeacherLessons from './pages/Profile/Teacher/Lessons';
import TeacherStudents from './pages/Profile/Teacher/Students';
import TeacherTests from './pages/Profile/Teacher/Tests';
import TeacherAnalytics from './pages/Profile/Teacher/Analytics';
import TeacherProfile from './pages/Profile/Teacher/Profile';

// Student Pages
import StudentCourses from './pages/Profile/Student/Courses';
import StudentLessons from './pages/Profile/Student/Lessons';
import StudentTests from './pages/Profile/Student/Tests';
import StudentProgress from './pages/Profile/Student/Progress';
import StudentNotifications from './pages/Profile/Student/Notifications';
import StudentProfile from './pages/Profile/Student/Profile';
import ProfileEditRedirect from './pages/Profile/ProfileEditRedirect';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const user = JSON.parse(localStorage.getItem('user'));
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" />;
  }
  
  return children;
};

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);

  return (
    <AuthProvider>
      <NotificationProvider>
        <Router future={{ 
          v7_relativeSplatPath: true,
          v7_startTransition: true 
        }}>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <ProfileCompletionModal />
            <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/library" element={<Library />} />
              <Route path="/recordings" element={<Recordings />} />
              <Route path="/live" element={<Live />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
              <Route
                path="/profile/edit"
                element={
                  <ProtectedRoute allowedRoles={['student', 'teacher', 'admin']}>
                    <ProfileEditRedirect />
                  </ProtectedRoute>
                }
              />
              
              {/* Protected Routes */}
              <Route
                path="/course/:id"
                element={
                  <ProtectedRoute allowedRoles={['student', 'teacher', 'admin']}>
                    <CoursePlaylist />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/test/:id"
                element={
                  <ProtectedRoute allowedRoles={['student', 'teacher', 'admin']}>
                    <TestPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/progress"
                element={
                  <ProtectedRoute allowedRoles={['student', 'teacher', 'admin']}>
                    <ProgressPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['student', 'admin']}>
                    <StudentDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/teacher/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['teacher', 'admin']}>
                    <TeacherDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              
              {/* Admin Routes */}
              <Route
                path="/admin/users"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminUsers />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/courses"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminCourses />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/lessons"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminLessons />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/books"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminBooks />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/tests"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminTests />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/notifications"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminNotifications />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/send-notification"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <SendNotification />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/sent-notifications"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <SentNotifications />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/settings"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminSettings />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/profile"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminProfile />
                  </ProtectedRoute>
                }
              />

              {/* Teacher Routes */}
              <Route
                path="/teacher/courses"
                element={
                  <ProtectedRoute allowedRoles={['teacher', 'admin']}>
                    <TeacherCourses />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/teacher/lessons"
                element={
                  <ProtectedRoute allowedRoles={['teacher', 'admin']}>
                    <TeacherLessons />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/teacher/students"
                element={
                  <ProtectedRoute allowedRoles={['teacher', 'admin']}>
                    <TeacherStudents />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/teacher/tests"
                element={
                  <ProtectedRoute allowedRoles={['teacher', 'admin']}>
                    <TeacherTests />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/teacher/analytics"
                element={
                  <ProtectedRoute allowedRoles={['teacher', 'admin']}>
                    <TeacherAnalytics />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/teacher/profile"
                element={
                  <ProtectedRoute allowedRoles={['teacher', 'admin']}>
                    <TeacherProfile />
                  </ProtectedRoute>
                }
              />

              {/* Student Routes */}
              <Route
                path="/student/courses"
                element={
                  <ProtectedRoute allowedRoles={['student', 'admin']}>
                    <StudentCourses />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student/lessons"
                element={
                  <ProtectedRoute allowedRoles={['student', 'admin']}>
                    <StudentLessons />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student/tests"
                element={
                  <ProtectedRoute allowedRoles={['student', 'admin']}>
                    <StudentTests />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student/progress"
                element={
                  <ProtectedRoute allowedRoles={['student', 'admin']}>
                    <StudentProgress />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student/notifications"
                element={
                  <ProtectedRoute allowedRoles={['student', 'admin']}>
                    <StudentNotifications />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/student/profile"
                element={
                  <ProtectedRoute allowedRoles={['student', 'admin']}>
                    <StudentProfile />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
            <Footer />
          </div>
        </Router>
      </NotificationProvider>
    </AuthProvider>
  );
}

export default App;

