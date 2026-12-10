
import type {
    AdminProfile,
    GymDatabase,
} from "@/data/types";

export const seedAdmin: AdminProfile = {
    name: "Gym Administrator",
    email: "admin@gymfit.com",
    password: "Admin@123",
};

export const seedDatabase: GymDatabase = {
    members: [
        {
            id: "member-001",
            name: "Rahul Sharma",
            email: "rahul@example.com",
            phone: "9876543210",
            password: "Member@123",
            planId: "plan-yearly",
            startDate: "2026-01-01",
            expiryDate: "2027-01-01",
            status: "active",
            joinedAt: "2026-01-01",
        },
        {
            id: "member-002",
            name: "Priya Verma",
            email: "priya@example.com",
            phone: "9876543211",
            password: "Member@123",
            planId: "plan-monthly",
            startDate: "2026-11-01",
            expiryDate: "2026-12-01",
            status: "expired",
            joinedAt: "2026-11-01",
        },
    ],

    membershipPlans: [
        {
            id: "plan-monthly",
            name: "Monthly",
            duration: 1,
            price: 1999,
            description: "Flexible monthly fitness membership.",
            features: [
                "Gym Access",
                "Locker Facility",
                "General Workout Plan",
            ],
            active: true,
            popular: false,
        },
        {
            id: "plan-quarterly",
            name: "Quarterly",
            duration: 3,
            price: 4999,
            description: "Three months of focused fitness.",
            features: [
                "Full Gym Access",
                "Group Classes",
                "Fitness Assessment",
            ],
            active: true,
            popular: false,
        },
        {
            id: "plan-half-yearly",
            name: "Half Yearly",
            duration: 6,
            price: 8999,
            description: "Six months to build consistency.",
            features: [
                "Full Gym Access",
                "Group Classes",
                "Trainer Guidance",
                "Progress Tracking",
            ],
            active: true,
            popular: true,
        },
        {
            id: "plan-yearly",
            name: "Yearly",
            duration: 12,
            price: 14999,
            description: "Complete year-round fitness access.",
            features: [
                "Unlimited Gym Access",
                "Group Classes",
                "Trainer Guidance",
                "Fitness Assessment",
                "Workout Planning",
            ],
            active: true,
            popular: false,
        },
    ],

    membershipRequests: [],
    bookings: [],

    trainers: [
        {
            id: "trainer-001",
            name: "Alex Morgan",
            specialization: "Strength & Conditioning",
            experience: 8,
            image: "/images/trainers/trainer-1.jpg",
            bio: "Specialist in strength development and athletic conditioning.",
            active: true,
        },
        {
            id: "trainer-002",
            name: "Sarah Williams",
            specialization: "Yoga & Flexibility",
            experience: 6,
            image: "/images/trainers/trainer-2.jpg",
            bio: "Helping members improve mobility, flexibility and balance.",
            active: true,
        },
    ],

    classes: [
        {
            id: "class-001",
            name: "Morning Strength",
            description: "Strength and resistance training session.",
            trainerId: "trainer-001",
            date: "2026-12-15",
            time: "07:00",
            duration: 60,
            capacity: 20,
            active: true,
        },
        {
            id: "class-002",
            name: "Evening Yoga",
            description: "Yoga, breathing and flexibility session.",
            trainerId: "trainer-002",
            date: "2026-12-15",
            time: "18:00",
            duration: 45,
            capacity: 15,
            active: true,
        },
    ],

    attendance: [],
    notifications: [],


    testimonials: [
        {
            id: "testimonial-001",
            name: "Rahul Sharma",
            role: "Gym Member",
            message: "The trainers and facilities have made my fitness journey much more consistent.",
            rating: 5,
            image: "",
            active: true,
        },
        {
            id: "testimonial-002",
            name: "Priya Verma",
            role: "Fitness Member",
            message: "A motivating environment with excellent training support.",
            rating: 5,
            image: "",
            active: true,
        },
    ],


    websiteContent: {
        heroTitle: "BUILT BY DISCIPLINE. DEFINED BY STRENGTH.",
        heroSubtitle: "Train smarter, push harder and become your strongest self.",
        heroImage: "/images/gym-hero.jpg",
        aboutTitle: "MORE THAN JUST A GYM",
        aboutDescription: "A premium fitness destination designed to help you achieve your goals.",
        contactEmail: "hello@gymfit.com",
        contactPhone: "+91 98765 43210",
        address: "New Delhi, India",
    },

    activityLogs: [],
};
