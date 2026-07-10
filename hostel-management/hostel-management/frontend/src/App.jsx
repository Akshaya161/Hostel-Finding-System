import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './routes/ProtectedRoute';

// Modern Components
import Navbar from './components/modern/Navbar';
import Footer from './components/modern/Footer';

// Pages
import Home from './pages/modern/Home';
import SearchHostels from './pages/modern/SearchHostels';
import AboutUs from './pages/modern/AboutUs';
import Login from './pages/modern/Login';
import Register from './pages/modern/Register';
import HostelDetails from './pages/HostelDetails';

// Dashboards
import UserDashboard from './dashboards/UserDashboard';
import OwnerDashboard from './dashboards/OwnerDashboard';
import AdminDashboard from './dashboards/AdminDashboard';

// Owner Pages
import AddHostel from './owner/AddHostel';
import ManageHostels from './owner/ManageHostels';
import ManageRooms from './owner/ManageRooms';

// Admin Pages
import ManageUsers from './admin/ManageUsers';
import ManageHostelsAdmin from './admin/ManageHostels';
import SystemStats from './admin/SystemStats';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/hostels" element={<SearchHostels />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/hostels/:id" element={<HostelDetails />} />

              {/* User Routes */}
              <Route
                path="/user/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['user']}>
                    <UserDashboard />
                  </ProtectedRoute>
                }
              />

              {/* Owner Routes */}
              <Route
                path="/owner/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['owner']}>
                    <OwnerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/owner/add-hostel"
                element={
                  <ProtectedRoute allowedRoles={['owner']}>
                    <AddHostel />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/owner/manage-hostels"
                element={
                  <ProtectedRoute allowedRoles={['owner']}>
                    <ManageHostels />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/owner/manage-rooms/:hostelId"
                element={
                  <ProtectedRoute allowedRoles={['owner']}>
                    <ManageRooms />
                  </ProtectedRoute>
                }
              />

              {/* Admin Routes */}
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/users"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <ManageUsers />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/hostels"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <ManageHostelsAdmin />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/stats"
                element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <SystemStats />
                  </ProtectedRoute>
                }
              />

              {/* Catch all */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
        
        {/* Toast Notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '12px',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
            },
            success: {
              iconTheme: {
                primary: '#10b981',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </AuthProvider>
    </Router>
  );
}

export default App;
