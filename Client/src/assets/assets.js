import logo from "./logo.svg";
import gmail_logo from "./gmail_logo.svg";
import facebook_logo from "./facebook_logo.svg";
import instagram_logo from "./instagram_logo.svg";
import twitter_logo from "./twitter_logo.svg";
import menu_icon from "./menu_icon.svg";
import search_icon from "./search_icon.svg"
import close_icon from "./close_icon.svg"
import users_icon from "./users_icon.svg"
import car_icon from "./car_icon.svg"
import location_icon from "./location_icon.svg"
import fuel_icon from "./fuel_icon.svg"
import addIcon from "./addIcon.svg"
import carIcon from "./carIcon.svg"
import carIconColored from "./carIconColored.svg"
import dashboardIcon from "./dashboardIcon.svg"
import dashboardIconColored from "./dashboardIconColored.svg"
import addIconColored from "./addIconColored.svg"
import listIcon from "./listIcon.svg"
import listIconColored from "./listIconColored.svg"
import cautionIconColored from "./cautionIconColored.svg"
import arrow_icon from "./arrow_icon.svg"
import star_icon from "./star_icon.svg"
import check_icon from "./check_icon.svg"
import tick_icon from "./tick_icon.svg"
import delete_icon from "./delete_icon.svg"
import eye_icon from "./eye_icon.svg"
import eye_close_icon from "./eye_close_icon.svg"
import filter_icon from "./filter_icon.svg"
import edit_icon from "./edit_icon.svg"
import calendar_icon_colored from "./calendar_icon_colored.svg"
import location_icon_colored from "./location_icon_colored.svg"
import testimonial_image_1 from "./testimonial_image_1.png"
import testimonial_image_2 from "./testimonial_image_2.png"
import main_car from "./main_car.png"
import banner_car_image from "./banner_car_image.png"
import user_profile from "./user_profile.png"
import upload_icon from "./upload_icon.svg"
import car_image1 from "./car_image1.png"
import car_image2 from "./car_image2.png"
import car_image3 from "./car_image3.png"
import car_image4 from "./car_image4.png"

export const cityList = ['Pune', 'Mumbai', 'Bangalore', 'Delhi', 'Hyderabad', 'Chennai', 'Kolkata', 'Jaipur']

export const assets = {
    logo,
    gmail_logo,
    facebook_logo,
    instagram_logo,
    twitter_logo,
    menu_icon,
    search_icon,
    close_icon,
    users_icon,
    edit_icon,
    car_icon,
    location_icon,
    fuel_icon,
    addIcon,
    carIcon,
    carIconColored,
    dashboardIcon,
    dashboardIconColored,
    addIconColored,
    listIcon,
    listIconColored,
    cautionIconColored,
    calendar_icon_colored,
    location_icon_colored,
    arrow_icon,
    star_icon,
    check_icon,
    tick_icon,
    delete_icon,
    eye_icon,
    eye_close_icon,
    filter_icon,
    testimonial_image_1,
    testimonial_image_2,
    main_car,
    banner_car_image,
    car_image1,
    upload_icon,
    user_profile,
    car_image2,
    car_image3,
    car_image4
}

// OpenRide navigation links
export const menuLinks = [
    { name: "Home", path: "/" },
    { name: "Cars", path: "/cars" },
    { name: "How It Works", path: "/#how-it-works" },
    { name: "Features", path: "/#features" },
    { name: "Pricing", path: "/#pricing" },
    { name: "Documentation", path: "/#docs" },
]

export const ownerMenuLinks = [
    { name: "Dashboard", path: "/owner", icon: dashboardIcon, coloredIcon: dashboardIconColored },
    { name: "Add car", path: "/owner/add-car", icon: addIcon, coloredIcon: addIconColored },
    { name: "Manage Cars", path: "/owner/manage-cars", icon: carIcon, coloredIcon: carIconColored },
    { name: "Manage Bookings", path: "/owner/manage-bookings", icon: listIcon, coloredIcon: listIconColored },
]

// Featured car mock data for landing page
export const featuredCars = [
    {
        _id: "car_001",
        brand: "Tesla",
        model: "Model 3",
        image: car_image1,
        year: 2024,
        category: "Sedan",
        seating_capacity: 5,
        fuel_type: "Electric",
        transmission: "Automatic",
        pricePerDay: 3500,
        rating: 4.8,
        location: "Pune",
        isAvailable: true,
        mapCoords: { x: 38, y: 52 },
    },
    {
        _id: "car_002",
        brand: "Toyota",
        model: "Fortuner",
        image: car_image2,
        year: 2023,
        category: "SUV",
        seating_capacity: 7,
        fuel_type: "Diesel",
        transmission: "Automatic",
        pricePerDay: 4200,
        rating: 4.7,
        location: "Mumbai",
        isAvailable: true,
        mapCoords: { x: 28, y: 48 },
    },
    {
        _id: "car_003",
        brand: "Hyundai",
        model: "Creta",
        image: car_image3,
        year: 2024,
        category: "SUV",
        seating_capacity: 5,
        fuel_type: "Petrol",
        transmission: "Automatic",
        pricePerDay: 2200,
        rating: 4.6,
        location: "Bangalore",
        isAvailable: true,
        mapCoords: { x: 42, y: 78 },
    },
    {
        _id: "car_004",
        brand: "BMW",
        model: "3 Series",
        image: car_image4,
        year: 2023,
        category: "Luxury",
        seating_capacity: 5,
        fuel_type: "Petrol",
        transmission: "Automatic",
        pricePerDay: 5500,
        rating: 4.9,
        location: "Delhi",
        isAvailable: true,
        mapCoords: { x: 40, y: 25 },
    },
    {
        _id: "car_005",
        brand: "Mahindra",
        model: "Thar",
        image: car_image1,
        year: 2024,
        category: "SUV",
        seating_capacity: 4,
        fuel_type: "Diesel",
        transmission: "Manual",
        pricePerDay: 2800,
        rating: 4.5,
        location: "Jaipur",
        isAvailable: true,
        mapCoords: { x: 32, y: 30 },
    },
    {
        _id: "car_006",
        brand: "Mercedes",
        model: "C-Class",
        image: car_image2,
        year: 2024,
        category: "Luxury",
        seating_capacity: 5,
        fuel_type: "Hybrid",
        transmission: "Automatic",
        pricePerDay: 6500,
        rating: 4.9,
        location: "Hyderabad",
        isAvailable: true,
        mapCoords: { x: 48, y: 62 },
    },
    {
        _id: "car_007",
        brand: "Audi",
        model: "A6 Matrix",
        image: car_image3,
        year: 2023,
        category: "Luxury",
        seating_capacity: 5,
        fuel_type: "Petrol",
        transmission: "Automatic",
        pricePerDay: 6200,
        rating: 4.8,
        location: "Mumbai",
        isAvailable: true,
        mapCoords: { x: 26, y: 46 },
    },
    {
        _id: "car_008",
        brand: "Tata",
        model: "Nexon EV",
        image: car_image4,
        year: 2024,
        category: "Hatchback",
        seating_capacity: 5,
        fuel_type: "Electric",
        transmission: "Automatic",
        pricePerDay: 1950,
        rating: 4.6,
        location: "Pune",
        isAvailable: true,
        mapCoords: { x: 40, y: 54 },
    },
    {
        _id: "car_009",
        brand: "Ford",
        model: "Mustang GT",
        image: car_image1,
        year: 2022,
        category: "Convertible",
        seating_capacity: 2,
        fuel_type: "Petrol",
        transmission: "Automatic",
        pricePerDay: 8500,
        rating: 4.95,
        location: "Delhi",
        isAvailable: true,
        mapCoords: { x: 43, y: 22 },
    },
    {
        _id: "car_010",
        brand: "Kia",
        model: "Carnival",
        image: car_image2,
        year: 2023,
        category: "SUV",
        seating_capacity: 8,
        fuel_type: "Diesel",
        transmission: "Automatic",
        pricePerDay: 3800,
        rating: 4.75,
        location: "Chennai",
        isAvailable: true,
        mapCoords: { x: 52, y: 82 },
    },
    {
        _id: "car_011",
        brand: "Honda",
        model: "City e:HEV",
        image: car_image3,
        year: 2024,
        category: "Sedan",
        seating_capacity: 5,
        fuel_type: "Hybrid",
        transmission: "Automatic",
        pricePerDay: 2400,
        rating: 4.65,
        location: "Kolkata",
        isAvailable: true,
        mapCoords: { x: 72, y: 45 },
    },
    {
        _id: "car_012",
        brand: "Volkswagen",
        model: "Virtus GT",
        image: car_image4,
        year: 2024,
        category: "Sedan",
        seating_capacity: 5,
        fuel_type: "Petrol",
        transmission: "Manual",
        pricePerDay: 2100,
        rating: 4.7,
        location: "Bangalore",
        isAvailable: true,
        mapCoords: { x: 44, y: 76 },
    },
]

// Testimonial data
export const testimonialData = [
    {
        name: "Priya Sharma",
        role: "Product Manager",
        company: "TechCorp India",
        image: testimonial_image_1,
        review: "OpenRide transformed how we manage our company fleet. The booking process is seamless and the dashboard gives us complete visibility over vehicle utilization.",
    },
    {
        name: "Rahul Mehta",
        role: "Founder & CEO",
        company: "DriveEasy Rentals",
        image: testimonial_image_2,
        review: "As a rental business owner, I was looking for a platform I could customize. OpenRide's open-source approach and API-first architecture made it the perfect choice.",
    },
    {
        name: "Ananya Desai",
        role: "Software Engineer",
        company: "CloudScale",
        image: testimonial_image_1,
        review: "The developer experience is outstanding. I deployed OpenRide with Docker in under 10 minutes and had a fully functional rental platform running for our team.",
    },
]

// Platform features data
export const platformFeatures = [
    {
        title: "Smart Car Search",
        description: "Find vehicles instantly with intelligent filters for location, price, type, and availability.",
        icon: "search",
    },
    {
        title: "Real-Time Availability",
        description: "Live vehicle status updates ensure you always see accurate availability information.",
        icon: "clock",
    },
    {
        title: "Online Booking",
        description: "Complete your rental booking in minutes with our streamlined checkout process.",
        icon: "calendar",
    },
    {
        title: "Secure Payments",
        description: "PCI-compliant payment processing with support for multiple payment methods.",
        icon: "shield",
    },
    {
        title: "AI Recommendations",
        description: "Get personalized vehicle suggestions based on your preferences and trip requirements.",
        icon: "sparkles",
    },
    {
        title: "Dynamic Pricing",
        description: "Smart pricing algorithms that adjust rates based on demand, season, and availability.",
        icon: "trending",
    },
    {
        title: "Fleet Management",
        description: "Complete tools for managing vehicles, tracking utilization, and monitoring fleet health.",
        icon: "car",
    },
    {
        title: "Maintenance Tracking",
        description: "Schedule and track vehicle maintenance to keep your fleet in optimal condition.",
        icon: "wrench",
    },
    {
        title: "Analytics Dashboard",
        description: "Comprehensive analytics with revenue tracking, booking trends, and performance metrics.",
        icon: "chart",
    },
    {
        title: "REST API",
        description: "Full-featured RESTful API for seamless integration with your existing systems.",
        icon: "code",
    },
    {
        title: "Docker Deployment",
        description: "One-command deployment with Docker Compose for quick setup and scaling.",
        icon: "container",
    },
    {
        title: "Plugin Architecture",
        description: "Extend platform capabilities with a modular plugin system built for customization.",
        icon: "puzzle",
    },
]

// How it works steps
export const howItWorksSteps = [
    {
        step: "01",
        title: "Search",
        description: "Find cars based on location, price, type and availability.",
    },
    {
        step: "02",
        title: "Book",
        description: "Choose your car, dates and payment method.",
    },
    {
        step: "03",
        title: "Drive",
        description: "Pick up the car and enjoy your journey.",
    },
]

// Legacy data exports (kept for existing pages)
export const dummyUserData = {
  "_id": "6847f7cab3d8daecdb517095",
  "name": "Sanket Patil",
  "email": "sanket@example.com",
  "role": "owner",
  "image": user_profile,
}

export const dummyCarData = [
    {
        "_id": "67ff5bc069c03d4e45f30b77",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "brand": "BMW",
        "model": "X5",
        "image": car_image1,
        "year": 2006,
        "category": "SUV",
        "seating_capacity": 4,
        "fuel_type": "Hybrid",
        "transmission": "Semi-Automatic",
        "pricePerDay": 300,
        "location": "New York",
        "description": "The BMW X5 is a mid-size luxury SUV produced by BMW. The X5 made its debut in 1999 as the first SUV ever produced by BMW.",
        "isAvailable": true,
        "createdAt": "2025-04-16T07:26:56.215Z",
    },
    {
        "_id": "67ff6b758f1b3684286a2a65",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "brand": "Toyota",
        "model": "Corolla",
        "image": car_image2,
        "year": 2021,
        "category": "Sedan",
        "seating_capacity": 4,
        "fuel_type": "Diesel",
        "transmission": "Manual",
        "pricePerDay": 130,
        "location": "Chicago",
        "description": "The Toyota Corolla is a mid-size luxury sedan produced by Toyota. The Corolla made its debut in 2008 as the first sedan ever produced by Toyota.",
        "isAvailable": true,
        "createdAt": "2025-04-16T08:33:57.993Z",
    },
    {
        "_id": "67ff6b9f8f1b3684286a2a68",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "brand": "Jeep ",
        "model": "Wrangler",
        "image": car_image3,
        "year": 2023,
        "category": "SUV",
        "seating_capacity": 4,
        "fuel_type": "Hybrid",
        "transmission": "Automatic",
        "pricePerDay": 200,
        "location": "Los Angeles",
        "description": "The Jeep Wrangler is a mid-size luxury SUV produced by Jeep. The Wrangler made its debut in 2003 as the first SUV ever produced by Jeep.",
        "isAvailable": true,
        "createdAt": "2025-04-16T08:34:39.592Z",
    },
    {
        "_id": "68009c93a3f5fc6338ea7e34",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "brand": "Ford",
        "model": "Neo 6",
        "image": car_image4,
        "year": 2022,
        "category": "Sedan",
        "seating_capacity": 2,
        "fuel_type": "Diesel",
        "transmission": "Semi-Automatic",
        "pricePerDay": 209,
        "location": "Houston",
        "description": "This is a mid-size luxury sedan produced by Toyota. The Corolla made its debut in 2008 as the first sedan ever produced by Toyota.",
        "isAvailable": true,
        "createdAt": "2025-04-17T06:15:47.318Z",
    }
];

export const openRideBookingsData = [
    {
        _id: "OR-2026-9041",
        car: featuredCars[0], // Tesla Model 3
        pickupLocation: "Pune Airport",
        dropLocation: "Pune Station",
        pickupDate: "2026-08-15",
        returnDate: "2026-08-18",
        days: 3,
        status: "active",
        paymentMethod: "Credit Card (Visa ending in 4242)",
        rentalCost: 10500,
        insuranceCost: 1050,
        taxAmount: 577,
        totalPrice: 12127,
        securityDeposit: 5000,
        createdAt: "2026-08-01T10:30:00.000Z",
    },
    {
        _id: "OR-2026-8812",
        car: featuredCars[1], // Toyota Fortuner
        pickupLocation: "Mumbai Airport Terminal 2",
        dropLocation: "Mumbai Airport Terminal 2",
        pickupDate: "2026-08-20",
        returnDate: "2026-08-22",
        days: 2,
        status: "confirmed",
        paymentMethod: "UPI (sanket@upi)",
        rentalCost: 8400,
        insuranceCost: 700,
        taxAmount: 455,
        totalPrice: 9555,
        securityDeposit: 5000,
        createdAt: "2026-08-05T14:20:00.000Z",
    },
    {
        _id: "OR-2026-7520",
        car: featuredCars[2], // Hyundai Creta
        pickupLocation: "Bangalore Hub",
        dropLocation: "Bangalore Hub",
        pickupDate: "2026-07-10",
        returnDate: "2026-07-12",
        days: 2,
        status: "completed",
        paymentMethod: "Net Banking (HDFC)",
        rentalCost: 4400,
        insuranceCost: 700,
        taxAmount: 255,
        totalPrice: 5355,
        securityDeposit: 5000,
        createdAt: "2026-07-02T09:15:00.000Z",
    },
    {
        _id: "OR-2026-6410",
        car: featuredCars[3], // BMW 3 Series
        pickupLocation: "Delhi Airport",
        dropLocation: "Delhi Airport",
        pickupDate: "2026-06-01",
        returnDate: "2026-06-03",
        days: 2,
        status: "cancelled",
        paymentMethod: "Credit Card (Mastercard)",
        rentalCost: 11000,
        insuranceCost: 700,
        taxAmount: 585,
        totalPrice: 12285,
        securityDeposit: 5000,
        createdAt: "2026-05-28T16:00:00.000Z",
    },
];

export const dummyMyBookingsData = [
    {
        "_id": "68482bcc98eb9722b7751f70",
        "car": dummyCarData[0],
        "user": "6847f7cab3d8daecdb517095",
        "owner": "6847f7cab3d8daecdb517095",
        "pickupDate": "2025-06-13T00:00:00.000Z",
        "returnDate": "2025-06-14T00:00:00.000Z",
        "status": "confirmed",
        "price": 440,
        "createdAt": "2025-06-10T12:57:48.244Z",
    },
    {
        "_id": "68482bb598eb9722b7751f60",
        "car": dummyCarData[1],
        "user": "6847f7cab3d8daecdb517095",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "pickupDate": "2025-06-12T00:00:00.000Z",
        "returnDate": "2025-06-12T00:00:00.000Z",
        "status": "pending",
        "price": 130,
        "createdAt": "2025-06-10T12:57:25.613Z",
    },
    {
        "_id": "684800fa0fb481c5cfd92e56",
        "car": dummyCarData[2],
        "user": "6847f7cab3d8daecdb517095",
        "owner": "67fe3467ed8a8fe17d0ba6e2",
        "pickupDate": "2025-06-11T00:00:00.000Z",
        "returnDate": "2025-06-12T00:00:00.000Z",
        "status": "pending",
        "price": 600,
        "createdAt": "2025-06-10T09:55:06.379Z",
    },
    {
        "_id": "6847fe790fb481c5cfd92d94",
        "car": dummyCarData[3],
        "user": "6847f7cab3d8daecdb517095",
        "owner": "6847f7cab3d8daecdb517095",
        "pickupDate": "2025-06-11T00:00:00.000Z",
        "returnDate": "2025-06-12T00:00:00.000Z",
        "status": "confirmed",
        "price": 440,
        "createdAt": "2025-06-10T09:44:25.410Z",
    }
]

export const dummyDashboardData = {
    "totalCars": 4,
    "totalBookings": 2,
    "pendingBookings": 0,
    "completedBookings": 2,
    "recentBookings": [
        dummyMyBookingsData[0],
        dummyMyBookingsData[1]
    ],
    "monthlyRevenue": 840
}