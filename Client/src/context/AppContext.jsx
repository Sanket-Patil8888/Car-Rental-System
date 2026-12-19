import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { AppContext } from "./appContext.js";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";

export const AppProvider = ({ children }) => {
    const navigate = useNavigate();
    const currency = import.meta.env.VITE_CURRENCY || "₹";

    const [darkMode, setDarkMode] = useState(false);
    const [token, setToken] = useState(localStorage.getItem('token') || null); 
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('openride_user');
        return savedUser ? JSON.parse(savedUser) : null;
    }); 
    const [authModalState, setAuthModalState] = useState('login'); // 'login' | 'register' | 'forgot' | 'reset'
    const [isOwner, setIsOwner] = useState(user?.role === 'owner'); 
    const [showLogin, setShowLogin] = useState(false); 
    const [pickupDate, setPickupDate] = useState(''); 
    const [returnDate, setReturnDate] = useState('');
    
    const [cars, setCars] = useState([]);
    const [compareCars, setCompareCars] = useState([]);

    const [userBookings, setUserBookings] = useState(() => {
        const saved = localStorage.getItem('openride_user_bookings');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (error) {
                console.error('Unable to parse saved bookings:', error);
            }
        }
        return [];
    });

    const addNewBooking = (newBookingData) => {
        const updated = [newBookingData, ...userBookings];
        setUserBookings(updated);
        localStorage.setItem('openride_user_bookings', JSON.stringify(updated));
    };

    const cancelBooking = (bookingId) => {
        const updated = userBookings.map((b) => {
            if (b._id === bookingId) {
                return { ...b, status: 'cancelled' };
            }
            return b;
        });
        setUserBookings(updated);
        localStorage.setItem('openride_user_bookings', JSON.stringify(updated));
        toast.success('Booking cancelled successfully');
    };

    // Favorites / Saved Cars State
    const [favorites, setFavorites] = useState(() => {
        const saved = localStorage.getItem('openride_user_favorites');
        if (!saved) return [];
        try {
            return JSON.parse(saved);
        } catch (error) {
            console.error('Unable to parse saved favorites:', error);
            return [];
        }
    });

    const toggleFavorite = (carId) => {
        const isFav = favorites.includes(carId);
        let updated;
        if (isFav) {
            updated = favorites.filter((id) => id !== carId);
            toast.success('Removed from saved cars');
        } else {
            updated = [...favorites, carId];
            toast.success('Added to saved cars');
        }
        setFavorites(updated);
        localStorage.setItem('openride_user_favorites', JSON.stringify(updated));
    };

    // Notifications State
    const [notifications, setNotifications] = useState([
        {
            id: 'notif_1',
            title: 'Booking Confirmed!',
            message: 'Your Tesla Model 3 reservation OR-2026-9041 is confirmed for Aug 15.',
            time: '2 hours ago',
            read: false,
            type: 'booking',
        },
        {
            id: 'notif_2',
            title: 'Security Deposit Refunded',
            message: 'Refund of ₹5,000 for rental OR-2026-7520 processed to your bank account.',
            time: '1 day ago',
            read: false,
            type: 'payment',
        },
        {
            id: 'notif_3',
            title: 'Monsoon Weekend Discount 🌧️',
            message: 'Get 15% off on all SUV bookings this weekend with code RAIN15.',
            time: '3 days ago',
            read: true,
            type: 'promo',
        },
    ]);

    const markNotificationRead = (notifId) => {
        setNotifications((prev) =>
            prev.map((n) => (n.id === notifId ? { ...n, read: true } : n))
        );
    };

    // Open Auth Modal helper
    const openAuthModal = (view = 'login') => {
        setAuthModalState(view);
        setShowLogin(true);
    };

    const loginUser = async (email, password) => {
        try {
            const { data } = await axios.post('/api/user/login', { email, password });
            if (data.success) {
                setToken(data.token);
                localStorage.setItem('token', data.token);
                setUser(data.user);
                localStorage.setItem('openride_user', JSON.stringify(data.user));
                setIsOwner(data.user?.role === 'owner');
                setShowLogin(false);
                toast.success('Logged in successfully!');
                return true;
            } else {
                toast.error(data.message);
                return false;
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message || 'Login failed');
            return false;
        }
    };

    const registerUser = async (name, email, password, role = 'user', phone = '') => {
        try {
            const { data } = await axios.post('/api/user/register', { name, email, password, role, phone });
            if (data.success) {
                setToken(data.token);
                localStorage.setItem('token', data.token);
                setUser(data.user);
                localStorage.setItem('openride_user', JSON.stringify(data.user));
                setIsOwner(data.user.role === 'owner');
                setShowLogin(false);
                toast.success('Account created successfully!');
                return true;
            } else {
                toast.error(data.message);
                return false;
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message || 'Registration failed');
            return false;
        }
    };

    // Update Profile Function
    const updateUserProfile = (updatedFields) => {
        if (!user) return;
        const updated = { ...user, ...updatedFields };
        setUser(updated);
        localStorage.setItem('openride_user', JSON.stringify(updated));
        toast.success('Profile updated successfully!');
    };

    // Compare Cars functions
    const addToCompare = (car) => {
        if (compareCars.length >= 3) {
            toast.error('You can compare up to 3 cars only');
            return;
        }
        if (compareCars.find(c => c._id === car._id)) {
            toast.error('Car already added to comparison');
            return;
        }
        setCompareCars([...compareCars, car]);
        toast.success('Car added to comparison');
    };
    
    const removeFromCompare = (carId) => {
        setCompareCars(compareCars.filter(c => c._id !== carId));
        toast.success('Car removed from comparison');
    };
    
    const clearCompare = () => {
        setCompareCars([]);
    };

    // Function to check user session on API
    const fetchUser = useCallback(async () => {
        try {
            const { data } = await axios.get('/api/user/data');
            if (data.success) {
                setUser(data.user);
                localStorage.setItem('openride_user', JSON.stringify(data.user));
                setIsOwner(data.user.role === 'owner');
            }
        } catch (error) {
            console.error('Unable to load current user:', error);
        }
    }, []);

    const fetchCars = useCallback(async () => {
        try {
            const { data } = await axios.get('/api/user/cars');
            if (data.success && data.cars && data.cars.length > 0) {
                setCars(data.cars);
            }
        } catch (error) {
            console.error('Unable to load cars:', error);
        }
    }, []);

    const fetchUserBookings = useCallback(async () => {
        try {
            const { data } = await axios.get('/api/bookings/user');
            if (data.success && data.bookings) {
                setUserBookings(data.bookings);
            }
        } catch (error) {
            console.error('Unable to load bookings:', error);
        }
    }, []);

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('openride_user');
        setToken(null);
        setUser(null);
        setIsOwner(false);
        axios.defaults.headers.common['Authorization'] = '';
        toast.success('You have been logged out');
        navigate('/');
    };

    useEffect(() => {
        axios.defaults.headers.common['Authorization'] = token || '';
        const timer = setTimeout(() => {
            if (token) {
                void fetchUser();
                void fetchUserBookings();
            }
            void fetchCars();
        }, 0);
        return () => clearTimeout(timer);
    }, [token, fetchCars, fetchUser, fetchUserBookings]);


    const value = {
        navigate,
        currency,
        axios,
        user,
        setUser,
        token,
        setToken,
        isOwner,
        setIsOwner,
        fetchUser,
        showLogin,
        setShowLogin,
        authModalState,
        setAuthModalState,
        openAuthModal,
        loginUser,
        registerUser,
        updateUserProfile,
        logout,
        fetchCars,
        fetchUserBookings,
        cars,
        setCars,
        pickupDate,
        setPickupDate,
        returnDate,
        setReturnDate,
        compareCars,
        addToCompare,
        removeFromCompare,
        clearCompare,
        userBookings,
        setUserBookings,
        addNewBooking,
        cancelBooking,
        favorites,
        toggleFavorite,
        notifications,
        markNotificationRead,
        darkMode,
        setDarkMode
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};
