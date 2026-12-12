export type Category = "Hospital" | "Clinic" | "Pharmacy" | "Restaurant" | "Office" | "Salon" | "Bank";

export interface Business {
  id: string;
  name: string;
  category: Category;
  address: string;
  city: string;
  queueLength: number;
  estimatedWait: number;
  rating: number;
  isOpen: boolean;
  image: string;
  services: Service[];
}

export interface Service {
  id: string;
  name: string;
  price: string;
  duration: string;
}

export interface Token {
  id: string;
  number: string;
  businessId: string;
  businessName: string;
  serviceName: string;
  status: "waiting" | "serving" | "completed" | "skipped";
  position: number;
  estimatedWait: number;
  createdAt: string;
}

export interface QueueStats {
  totalTokensToday: number;
  avgWaitTime: number;
  completedToday: number;
  activeNow: number;
}

export const categories: Category[] = [
  "Hospital",
  "Clinic",
  "Pharmacy",
  "Restaurant",
  "Office",
  "Salon",
  "Bank",
];

export const businesses: Business[] = [
  {
    id: "b1",
    name: "Shifa International Hospital",
    category: "Hospital",
    address: "14 Mureedabad, Main GT Road",
    city: "Islamabad",
    queueLength: 12,
    estimatedWait: 45,
    rating: 4.5,
    isOpen: true,
    image: "/hospital.svg",
    services: [
      { id: "s1", name: "General Checkup", price: "PKR 2,000", duration: "30 min" },
      { id: "s2", name: "Lab Tests", price: "PKR 5,500", duration: "45 min" },
      { id: "s3", name: "Consultation", price: "PKR 3,000", duration: "20 min" },
    ],
  },
  {
    id: "b2",
    name: "Dr. Asad's Clinic",
    category: "Clinic",
    address: "F-8 Markaz, Blue Area",
    city: "Islamabad",
    queueLength: 5,
    estimatedWait: 20,
    rating: 4.8,
    isOpen: true,
    image: "/clinic.svg",
    services: [
      { id: "s4", name: "Dental Checkup", price: "PKR 1,500", duration: "30 min" },
      { id: "s5", name: "Teeth Cleaning", price: "PKR 3,000", duration: "45 min" },
      { id: "s6", name: "X-Ray", price: "PKR 2,500", duration: "15 min" },
    ],
  },
  {
    id: "b3",
    name: "Cash & Carry Pharmacy",
    category: "Pharmacy",
    address: "Liberty Market, Gulberg III",
    city: "Lahore",
    queueLength: 8,
    estimatedWait: 15,
    rating: 4.2,
    isOpen: true,
    image: "/pharmacy.svg",
    services: [
      { id: "s7", name: "Prescription Pickup", price: "Varies", duration: "10 min" },
      { id: "s8", name: "Health Consultation", price: "PKR 500", duration: "15 min" },
      { id: "s9", name: "Blood Pressure Check", price: "Free", duration: "5 min" },
    ],
  },
  {
    id: "b4",
    name: "Butt Karahi House",
    category: "Restaurant",
    address: "G.T Road, Near Ravi Bridge",
    city: "Lahore",
    queueLength: 15,
    estimatedWait: 35,
    rating: 4.6,
    isOpen: true,
    image: "/restaurant.svg",
    services: [
      { id: "s10", name: "Dine-In Seating", price: "Varies", duration: "60 min" },
      { id: "s11", name: "Takeaway Order", price: "Varies", duration: "20 min" },
      { id: "s12", name: "Catering Inquiry", price: "Custom", duration: "30 min" },
    ],
  },
  {
    id: "b5",
    name: "HBL Main Branch",
    category: "Bank",
    address: "M.A. Jinnah Road, Saddar",
    city: "Karachi",
    queueLength: 20,
    estimatedWait: 50,
    rating: 3.9,
    isOpen: true,
    image: "/bank.svg",
    services: [
      { id: "s13", name: "Account Opening", price: "Free", duration: "30 min" },
      { id: "s14", name: "Loan Consultation", price: "Free", duration: "25 min" },
      { id: "s15", name: "Cheque Deposit", price: "Free", duration: "10 min" },
    ],
  },
  {
    id: "b6",
    name: "Studio G Salon",
    category: "Salon",
    address: "DHA Phase 5, Commercial Area",
    city: "Lahore",
    queueLength: 3,
    estimatedWait: 15,
    rating: 4.7,
    isOpen: true,
    image: "/salon.svg",
    services: [
      { id: "s16", name: "Haircut", price: "PKR 1,200", duration: "30 min" },
      { id: "s17", name: "Facial", price: "PKR 2,500", duration: "45 min" },
      { id: "s18", name: "Manicure & Pedicure", price: "PKR 3,000", duration: "60 min" },
    ],
  },
  {
    id: "b7",
    name: "NADRA Office",
    category: "Office",
    address: "G-8/1, Markaz",
    city: "Islamabad",
    queueLength: 30,
    estimatedWait: 90,
    rating: 3.2,
    isOpen: true,
    image: "/office.svg",
    services: [
      { id: "s19", name: "CNIC Renewal", price: "PKR 750", duration: "30 min" },
      { id: "s20", name: "CNIC New", price: "PKR 750", duration: "30 min" },
      { id: "s21", name: "Family Registration", price: "PKR 500", duration: "20 min" },
    ],
  },
  {
    id: "b8",
    name: "Aga Khan University Hospital",
    category: "Hospital",
    address: "Stadium Road, Patricia Nalli",
    city: "Karachi",
    queueLength: 18,
    estimatedWait: 60,
    rating: 4.7,
    isOpen: true,
    image: "/hospital.svg",
    services: [
      { id: "s22", name: "Emergency", price: "PKR 5,000", duration: "30 min" },
      { id: "s23", name: "OPD", price: "PKR 3,500", duration: "25 min" },
      { id: "s24", name: "Diagnostic", price: "PKR 8,000", duration: "45 min" },
    ],
  },
  {
    id: "b9",
    name: "McDonald's Clifton",
    category: "Restaurant",
    address: "Clifton Block 5, Seaview",
    city: "Karachi",
    queueLength: 10,
    estimatedWait: 15,
    rating: 4.1,
    isOpen: true,
    image: "/restaurant.svg",
    services: [
      { id: "s25", name: "Dine-In", price: "Varies", duration: "20 min" },
      { id: "s26", name: "Drive-Through", price: "Varies", duration: "10 min" },
      { id: "s27", name: "Delivery", price: "Varies", duration: "35 min" },
    ],
  },
  {
    id: "b10",
    name: "The Citizens Foundation",
    category: "Office",
    address: "Tipu Sultan Road, PECHS",
    city: "Karachi",
    queueLength: 2,
    estimatedWait: 5,
    rating: 4.9,
    isOpen: false,
    image: "/office.svg",
    services: [
      { id: "s28", name: "Donation", price: "Varies", duration: "10 min" },
      { id: "s29", name: "Volunteer Registration", price: "Free", duration: "15 min" },
    ],
  },
];

export const myTokens: Token[] = [
  {
    id: "t1",
    number: "QL-421",
    businessId: "b1",
    businessName: "Shifa International Hospital",
    serviceName: "General Checkup",
    status: "waiting",
    position: 5,
    estimatedWait: 30,
    createdAt: "10:30 AM",
  },
  {
    id: "t2",
    number: "QL-108",
    businessId: "b3",
    businessName: "Cash & Carry Pharmacy",
    serviceName: "Prescription Pickup",
    status: "completed",
    position: 0,
    estimatedWait: 0,
    createdAt: "Yesterday",
  },
];

export const dashboardStats: QueueStats = {
  totalTokensToday: 156,
  avgWaitTime: 22,
  completedToday: 138,
  activeNow: 18,
};

export const queueData = [
  { name: "Mon", tokens: 120 },
  { name: "Tue", tokens: 145 },
  { name: "Wed", tokens: 132 },
  { name: "Thu", tokens: 168 },
  { name: "Fri", tokens: 190 },
  { name: "Sat", tokens: 210 },
  { name: "Sun", tokens: 85 },
];

export const waitTimeData = [
  { name: "Mon", wait: 18 },
  { name: "Tue", wait: 22 },
  { name: "Wed", wait: 15 },
  { name: "Thu", wait: 28 },
  { name: "Fri", wait: 35 },
  { name: "Sat", wait: 40 },
  { name: "Sun", wait: 12 },
];

export const recentTokens = [
  { id: "QT-001", patient: "Ahmed Khan", service: "General Checkup", status: "completed", time: "09:15 AM" },
  { id: "QT-002", patient: "Fatima Ali", service: "Lab Tests", status: "serving", time: "09:30 AM" },
  { id: "QT-003", patient: "Hassan Raza", service: "Consultation", status: "waiting", time: "09:45 AM" },
  { id: "QT-004", patient: "Ayesha Malik", service: "X-Ray", status: "waiting", time: "10:00 AM" },
  { id: "QT-005", patient: "Bilal Syed", service: "Dental Checkup", status: "completed", time: "10:15 AM" },
  { id: "QT-006", patient: "Zainab Noor", service: "Teeth Cleaning", status: "serving", time: "10:30 AM" },
  { id: "QT-007", patient: "Omar Farooq", service: "Blood Pressure Check", status: "completed", time: "10:45 AM" },
  { id: "QT-008", patient: "Sana Riaz", service: "Facial", status: "waiting", time: "11:00 AM" },
];

export const testimonials = [
  {
    name: "Dr. Sarah Ahmed",
    role: "Chief Medical Officer, Shifa Hospital",
    text: "QueueLess has transformed our patient flow. Wait times dropped by 40% and patient satisfaction is at an all-time high.",
    avatar: "SA",
  },
  {
    name: "Ahmed Raza",
    role: "Manager, HBL Branch",
    text: "Our customers love the transparency. They can see exactly where they are in the queue and plan their visit accordingly.",
    avatar: "AR",
  },
  {
    name: "Fatima Zahra",
    role: "Owner, Studio G Salon",
    text: "No more crowding at the reception. Clients just grab a token and relax. It's been a game-changer for us.",
    avatar: "FZ",
  },
  {
    name: "Kamran Ali",
    role: "Regular User",
    text: "I used to waste hours waiting at the NADRA office. With QueueLess, I know exactly when to show up. Brilliant!",
    avatar: "KA",
  },
];
