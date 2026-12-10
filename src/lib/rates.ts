/**
 * Rate cards. To change a price, edit the text below.
 * When the bridal prices are ready, set comingSoon to false and fill in rates.
 */
export type RateLine = {
  name: string;
  price: string;
  detail?: string;
};

export type RateCard = {
  id: string;
  title: string;
  year: string;
  comingSoon?: boolean;
  rates: RateLine[];
  includes?: string;
  notesTitle?: string;
  notes?: string[];
};

export const rateCards: RateCard[] = [
  {
    id: "casual",
    title: "Casual",
    year: "2026",
    rates: [
      { name: "Walk-in services", price: "GHS 600", detail: "At the Kumasi studio" },
      { name: "Home service", price: "GHS 800", detail: "We come to you" },
      { name: "Baby christening", price: "GHS 1,500" },
    ],
    includes: "Walk-in and home service include a birthday shoot, a graduation shoot, and wedding-guest glam.",
    notesTitle: "Worthy of note",
    notes: [
      "An initial non-refundable, non-transferable deposit of 50% secures the date. The remaining 50% is paid before the event day.",
      "Walk-in hours at the studio are 9 AM to 6 PM. Time outside those hours carries an extra fee.",
      "Out-of-studio bookings do not include transport. The client covers travel, and the cost depends on the location.",
    ],
  },
  {
    id: "bridal",
    title: "Bridal",
    year: "2026",
    comingSoon: true,
    rates: [],
  },
];
