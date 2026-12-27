export interface Testimonial {
  id: string;
  customerName: string;
  favoriteFlavor: string;
  rating: number;
  quote: string;
  verified: boolean;
}

export interface TestimonialSummary {
  averageRating: number;
  maxRating: number;
  totalReviewsLabel: string;
}

export const TESTIMONIAL_SUMMARY: TestimonialSummary = {
  averageRating: 4.9,
  maxRating: 5,
  totalReviewsLabel: '1.200+ ulasan',
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-nadia',
    customerName: 'Nadia Prameswari',
    favoriteFlavor: 'Strawberry Burst',
    rating: 5,
    quote:
      'Manisnya pas dan nggak bikin enek sama sekali. Diminum dingin habis aktivitas siang langsung terasa segar dan ringan di tenggorokan.',
    verified: true,
  },
  {
    id: 'rev-raka',
    customerName: 'Raka Aditya',
    favoriteFlavor: 'Paket Mix 6',
    rating: 5,
    quote:
      'Coba Paket Mix 6 buat kumpul bareng teman kantor, ternyata semua rasanya bersih dan unik. Sekarang Citrus Zing jadi stok wajib di kulkas.',
    verified: true,
  },
  {
    id: 'rev-salsa',
    customerName: 'Salsa Kartika',
    favoriteFlavor: 'Lychee Rose',
    rating: 5,
    quote:
      'Aroma mawarnya lembut banget, nggak menyengat. Dipadukan leci dingin rasanya mirip mocktail kafe tapi jauh lebih praktis.',
    verified: true,
  },
  {
    id: 'rev-dimas',
    customerName: 'Dimas Pratama',
    favoriteFlavor: 'Mango Tropical',
    rating: 5,
    quote:
      'Soda halusnya bikin nyaman diminum bahkan tanpa es batu tambahan. Gulanya rendah jadi tetap tenang kalau dinikmati tiap sore.',
    verified: true,
  },
];
