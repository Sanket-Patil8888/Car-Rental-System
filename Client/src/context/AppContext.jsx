import { createContext, useContext, useState, useEffect } from "react"; 
import axios from "axios";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { dummyUserData, openRideBookingsData } from "../assets/assets";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";

export const AppContext = createContext();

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

    // User Bookings State (loaded from localStorage or openRideBookingsData default)
    const [userBookings, setUserBookings] = useState(() => {
        const saved = localStorage.getItem('openride_user_bookings');
        if (saved) {
            try { return JSON.parse(saved); } catch (e) { /* ignore */ }
        }
        return openRideBookingsData;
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
        return saved ? JSON.parse(saved) : ['car_001', 'car_003'];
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

    // Mock Login Function (works standalone and syncs with backend if available)
    const loginUser = async (email, password) => {
        // ─── Mock Accounts (always checked first in demo mode) ────────────────
        const MOCK_ACCOUNTS = [
            {
                match: ['sanket', 'sanket@openride.in'],
                password: 'sanket123',
                user: {
                    _id: 'usr_owner_001',
                    name: 'Sanket Patil',
                    email: 'sanket@openride.in',
                    phone: '+91 98765 43210',
                    role: 'owner',
                    image: dummyUserData.image,
                    location: 'Pune, India',
                    createdAt: '2025-01-01T00:00:00Z',
                },
            },
            {
                match: ['prateek', 'prateek@openride.in'],
                password: 'Prateek@213',
                user: {
                    _id: 'usr_cust_002',
                    name: 'Prateek Khese',
                    email: 'prateek@openride.in',
                    phone: '+91 91234 56789',
                    role: 'customer',
                    image: dummyUserData.image,
                    location: 'Mumbai, India',
                    createdAt: '2025-06-15T00:00:00Z',
                },
            },
        ];

        const normalizedEmail = email.toLowerCase().trim();
        const account = MOCK_ACCOUNTS.find((a) =>
            a.match.includes(normalizedEmail)
        );

        // If it's a known demo account — validate password locally, skip backend
        if (account) {
            if (password !== account.password) {
                toast.error('Incorrect password. Please try again.');
                return false;
            }
            const mockToken = 'mock_jwt_' + account.user._id + '_' + Date.now();
            setToken(mockToken);
            localStorage.setItem('token', mockToken);
            setUser(account.user);
            localStorage.setItem('openride_user', JSON.stringify(account.user));
            setIsOwner(account.user.role === 'owner');
            setShowLogin(false);
            toast.success(`Welcome back, ${account.user.name}! ${account.user.role === 'owner' ? '👑' : '👋'}`);
            return true;
        }

        // For all other emails — try the real backend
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
            // Backend unreachable — generic guest session
            const mockUser = {
                _id: 'usr_mock_' + Date.now(),
                name: email.split('@')[0].replace('.', ' ').replace(/\b\w/g, c => c.toUpperCase()),
                email: email,
                phone: '+91 98765 00000',
                role: 'customer',
                image: dummyUserData.image,
                location: 'India',
                createdAt: new Date().toISOString(),
            };
            const mockToken = 'mock_jwt_token_' + Date.now();
            setToken(mockToken);
            localStorage.setItem('token', mockToken);
            setUser(mockUser);
            localStorage.setItem('openride_user', JSON.stringify(mockUser));
            setIsOwner(false);
            setShowLogin(false);
            toast.success(`Welcome, ${mockUser.name}!`);
            return true;
        }
    };

    // Mock Register Function
    const registerUser = async (name, email, password, role = 'customer', phone = '') => {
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
            // Mock Fallback
            const mockUser = {
                _id: "usr_mock_" + Date.now(),
                name: name || "New User",
                email: email,
                phone: phone || "+91 98765 43210",
                role: role,
                image: null,
                location: "Pune, India",
                createdAt: new Date().toISOString()
            };
            const mockToken = "mock_jwt_token_" + Date.now();
            setToken(mockToken);
            localStorage.setItem('token', mockToken);
            setUser(mockUser);
            localStorage.setItem('openride_user', JSON.stringify(mockUser));
            setIsOwner(role === 'owner');
            setShowLogin(false);
            toast.success(`Welcome to OpenRide, ${mockUser.name}!`);
            return true;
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
    const fetchUser = async () => {
        try {
            const { data } = await axios.get('/api/user/data');
            if (data.success) {
                setUser(data.user);
                localStorage.setItem('openride_user', JSON.stringify(data.user));
                setIsOwner(data.user.role === 'owner');
            }
        } catch (error) {
            // Keep local user if available
        }
    };

    const fetchCars = async () => {
        try {
            const { data } = await axios.get('/api/user/cars');
            if (data.success && data.cars && data.cars.length > 0) {
                setCars(data.cars);
            }
        } catch (error) {
            // cars array will use mock fallback if needed
        }
    };

    const fetchUserBookings = async () => {
        try {
            const { data } = await axios.get('/api/bookings/user');
            if (data.success && data.bookings) {
                setUserBookings(data.bookings);
            }
        } catch (error) {
            // Keep local state fallback
        }
    };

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
        if (token) {
            axios.defaults.headers.common['Authorization'] = `${token}`;
            fetchUser();
            fetchUserBookings();
        }
        fetchCars();
    }, [token]);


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

export const useAppContext = () => {
    return useContext(AppContext);
};