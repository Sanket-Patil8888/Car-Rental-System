import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Footer from './components/Footer.jsx'
import Cars from './pages/Cars.jsx'
import CarDetails from './pages/CarDetails.jsx'
import MyBookings from './pages/MyBookings.jsx'
import UserProfile from './components/UserProfile.jsx'
import CustomerDashboard from './pages/CustomerDashboard.jsx'
import LoginModal from './components/LoginModal.jsx'
import Layout from './pages/owner/Layout.jsx'
import Dashboard from './pages/owner/Dashboard.jsx'
import AddCar from './pages/owner/AddCar.jsx'
import ManageCars from './pages/owner/ManageCars.jsx'
import ManageBookings from './pages/owner/ManageBookings.jsx'
import Analytics from './pages/owner/Analytics.jsx'
import Users from './pages/owner/Users.jsx'
import Settings from './pages/owner/Settings.jsx'
import NotFound from './pages/NotFound.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import { Toaster } from 'react-hot-toast'
import { useAppContext } from './context/AppContext.jsx'

// Route wrappers to trigger Auth Modal on direct URL navigation
const LoginRoute = () => {
    const { openAuthModal } = useAppContext()
    useEffect(() => {
        openAuthModal('login')
    }, [openAuthModal])
    return <Home />
}

const RegisterRoute = () => {
    const { openAuthModal } = useAppContext()
    useEffect(() => {
        openAuthModal('register')
    }, [openAuthModal])
    return <Home />
}

const ForgotPasswordRoute = () => {
    const { openAuthModal } = useAppContext()
    useEffect(() => {
        openAuthModal('forgot')
    }, [openAuthModal])
    return <Home />
}

const ResetPasswordRoute = () => {
    const { openAuthModal } = useAppContext()
    useEffect(() => {
        openAuthModal('reset')
    }, [openAuthModal])
    return <Home />
}

const App = () => {
    const location = useLocation()
    const isAdminRoute = location.pathname.startsWith('/owner')

    return (
        <div className="min-h-screen bg-white text-navy-950 font-sans antialiased selection:bg-accent selection:text-white">
            <ScrollToTop />
            <Toaster 
                position="top-right"
                toastOptions={{
                    style: {
                        borderRadius: '12px',
                        background: '#0A1628',
                        color: '#fff',
                        fontSize: '12px',
                        fontWeight: '600',
                        boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.3)',
                    },
                    success: {
                        iconTheme: {
                            primary: '#0EA5E9',
                            secondary: '#fff',
                        },
                    },
                }}
            />
            
            {/* Global Auth Modal */}
            <LoginModal />

            {!isAdminRoute && <Navbar />}
            
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<LoginRoute />} />
                <Route path="/register" element={<RegisterRoute />} />
                <Route path="/forgot-password" element={<ForgotPasswordRoute />} />
                <Route path="/reset-password" element={<ResetPasswordRoute />} />
                <Route path="/profile" element={<UserProfile />} />
                <Route path="/dashboard" element={<CustomerDashboard />} />
                
                <Route path="/cars" element={<Cars />} />
                <Route path="/car-details/:id" element={<CarDetails />} />
                <Route path="/my-bookings" element={<MyBookings />} />
                
                <Route path="/owner" element={<Layout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="add-car" element={<AddCar />} />
                    <Route path="manage-cars" element={<ManageCars />} />
                    <Route path="manage-bookings" element={<ManageBookings />} />
                    <Route path="analytics" element={<Analytics />} />
                    <Route path="users" element={<Users />} />
                    <Route path="settings" element={<Settings />} />
                </Route>

                {/* Catch-all 404 Route */}
                <Route path="*" element={<NotFound />} />
            </Routes>
            
            {!isAdminRoute && <Footer />}
        </div>
    )
}

export default App
