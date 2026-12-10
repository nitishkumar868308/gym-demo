
export type MembershipStatus =
    | "active"
    | "pending"
    | "expired"
    | "rejected";

export interface MembershipPlan {
    id: string;
    name: string;
    duration: number;
    price: number;
    description: string;
    features: string[];
    active: boolean;
    popular: boolean;
}

export interface Member {
    id: string;
    name: string;
    email: string;
    phone: string;
    password: string;
    planId: string | null;
    startDate: string | null;
    expiryDate: string | null;
    status: MembershipStatus;
    joinedAt: string;
}

export interface MembershipRequest {
    id: string;
    memberId: string;
    planId: string;
    type: "new" | "renewal";
    status: "pending" | "approved" | "rejected";
    requestedAt: string;
}

export interface Trainer {
    id: string;
    name: string;
    specialization: string;
    experience: number;
    image: string;
    bio: string;
    active: boolean;
}

export interface FitnessClass {
    id: string;
    name: string;
    description: string;
    trainerId: string;
    date: string;
    time: string;
    duration: number;
    capacity: number;
    active: boolean;
}

export interface ClassBooking {
    id: string;
    memberId: string;
    classId: string;
    status: "confirmed" | "cancelled" | "pending";
    bookedAt: string;
}

export interface Attendance {
    id: string;
    memberId: string;
    classId: string | null;
    date: string;
    status: "present" | "absent";
}

export interface Notification {
    id: string;
    userId: string;
    title: string;
    message: string;
    read: boolean;
    createdAt: string;
}


export interface Testimonial {
    id: string;
    name: string;
    role: string;
    message: string;
    rating: number;
    image: string;
    active: boolean;
}


export interface WebsiteContent {
    heroTitle: string;
    heroSubtitle: string;
    heroImage: string;
    aboutTitle: string;
    aboutDescription: string;
    contactEmail: string;
    contactPhone: string;
    address: string;
}

export interface ActivityLog {
    id: string;
    action: string;
    description: string;
    createdAt: string;
    userId: string;
}

export interface GymDatabase {
    members: Member[];
    membershipPlans: MembershipPlan[];
    membershipRequests: MembershipRequest[];
    trainers: Trainer[];
    classes: FitnessClass[];
    bookings: ClassBooking[];
    attendance: Attendance[];
    notifications: Notification[];
    testimonials: Testimonial[];
    websiteContent: WebsiteContent;
    activityLogs: ActivityLog[];
}

export interface DemoSession {
    userId: string;
    role: "admin" | "member";
    loginAt: string;
}

export interface AdminProfile {
    name: string;
    email: string;
    password: string;
}
