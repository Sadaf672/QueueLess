export interface NearbyBusiness {
  id: string;
  name: string;
  category: string;
  distance: string;
  distanceKm: number;
  queueLength: number;
  estimatedWait: number;
  rating: number;
  isOpen: boolean;
  address: string;
  services: { name: string; price: string }[];
}

export const nearbyBusinesses: NearbyBusiness[] = [
  {
    id: "nb1",
    name: "Dr. Asad's Clinic",
    category: "Clinic",
    distance: "1.2 km away",
    distanceKm: 1.2,
    queueLength: 3,
    estimatedWait: 12,
    rating: 4.8,
    isOpen: true,
    address: "F-8 Markaz, Blue Area, Islamabad",
    services: [
      { name: "General Checkup", price: "PKR 1,500" },
      { name: "Consultation", price: "PKR 1,000" },
    ],
  },
  {
    id: "nb2",
    name: "City Care Hospital",
    category: "Hospital",
    distance: "2.5 km away",
    distanceKm: 2.5,
    queueLength: 7,
    estimatedWait: 28,
    rating: 4.4,
    isOpen: true,
    address: "G-9 Markaz, Main Road, Islamabad",
    services: [
      { name: "General Checkup", price: "PKR 2,500" },
      { name: "Lab Tests", price: "PKR 4,000" },
    ],
  },
  {
    id: "nb3",
    name: "HealthFirst Clinic",
    category: "Clinic",
    distance: "0.8 km away",
    distanceKm: 0.8,
    queueLength: 2,
    estimatedWait: 8,
    rating: 4.6,
    isOpen: true,
    address: "F-7 Markaz, Jinnah Avenue, Islamabad",
    services: [
      { name: "General Checkup", price: "PKR 1,800" },
      { name: "Consultation", price: "PKR 1,200" },
    ],
  },
  {
    id: "nb4",
    name: "Medicare Pharmacy",
    category: "Pharmacy",
    distance: "0.5 km away",
    distanceKm: 0.5,
    queueLength: 4,
    estimatedWait: 10,
    rating: 4.3,
    isOpen: true,
    address: "Blue Area, F-6, Islamabad",
    services: [
      { name: "Prescription Pickup", price: "Varies" },
      { name: "Health Check", price: "PKR 300" },
    ],
  },
  {
    id: "nb5",
    name: "Polyclinic Islamabad",
    category: "Hospital",
    distance: "3.1 km away",
    distanceKm: 3.1,
    queueLength: 15,
    estimatedWait: 55,
    rating: 4.1,
    isOpen: true,
    address: "G-5/2, Diplomatic Enclave, Islamabad",
    services: [
      { name: "OPD", price: "PKR 1,000" },
      { name: "Lab Tests", price: "PKR 3,500" },
    ],
  },
];

export function findFasterOptions(
  currentWait: number,
  currentBusinessId: string
): NearbyBusiness[] {
  return nearbyBusinesses
    .filter((b) => b.id !== currentBusinessId && b.isOpen && b.estimatedWait < currentWait - 5)
    .sort((a, b) => a.estimatedWait - b.estimatedWait);
}

export const rushPredictions = [
  { hour: "8 AM", level: "low" as const, tokens: 15 },
  { hour: "9 AM", level: "medium" as const, tokens: 35 },
  { hour: "10 AM", level: "high" as const, tokens: 55 },
  { hour: "11 AM", level: "high" as const, tokens: 60 },
  { hour: "12 PM", level: "medium" as const, tokens: 40 },
  { hour: "1 PM", level: "low" as const, tokens: 25 },
  { hour: "2 PM", level: "medium" as const, tokens: 38 },
  { hour: "3 PM", level: "high" as const, tokens: 50 },
  { hour: "4 PM", level: "high" as const, tokens: 58 },
  { hour: "5 PM", level: "high" as const, tokens: 65 },
  { hour: "6 PM", level: "medium" as const, tokens: 42 },
  { hour: "7 PM", level: "low" as const, tokens: 20 },
];

export function getCurrentRushLevel(): { level: "low" | "medium" | "high"; message: string; peakHours: string } {
  const hour = new Date().getHours();
  const entry = rushPredictions.find((r) => {
    const h = parseInt(r.hour);
    return hour >= h && hour < h + 1;
  }) || rushPredictions[0];

  let message = "";
  if (entry.level === "high") message = "High traffic expected. Consider visiting during off-peak hours.";
  else if (entry.level === "medium") message = "Moderate traffic. Queue times may vary.";
  else message = "Low traffic — great time to visit!";

  return { level: entry.level, message, peakHours: "10 AM – 11 AM & 4 PM – 6 PM" };
}
