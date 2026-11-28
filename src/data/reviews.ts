export interface ClientReview {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  metricBadge: string;
  service: string;
  review: string;
  date: string;
}

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: "review-1",
    name: "Marcus Vance",
    role: "Founder & CEO",
    company: "LuxeAura Paris",
    avatar: "/avatars/avatar-1.jpg",
    rating: 5,
    metricBadge: "6.4x Verified ROAS",
    service: "Paid Media & Meta CAPI",
    review:
      "Trend Ads overhauled our entire paid funnel after three other agencies burned our budget. Their Meta Conversions API setup and creative testing scaled our monthly revenue from $80k to $340k while holding a 6.4x ROAS. Genuinely elite partners.",
    date: "Verified Client · Q3 2026",
  },
  {
    id: "review-2",
    name: "David Sterling",
    role: "VP of Growth",
    company: "TechFlow Systems",
    avatar: "/avatars/avatar-2.jpg",
    rating: 5,
    metricBadge: "+480% Enterprise SQLs",
    service: "Next.js Web Engineering",
    review:
      "Our legacy platform was slow and leaking enterprise leads. Trend Ads engineered a Next.js platform with 99+ Lighthouse speed and interactive 3D WebGL infrastructure graphics that closed our Series A. Enterprise pipeline expanded 480% in two quarters.",
    date: "Verified Client · Q3 2026",
  },
  {
    id: "review-3",
    name: "Dr. Elena Rostova",
    role: "Head of Product",
    company: "Aura Health & Biometrics",
    avatar: "/avatars/avatar-3.jpg",
    rating: 5,
    metricBadge: "180k+ Downloads · 4.9★",
    service: "React Native Mobile App",
    review:
      "The mobile app Trend Ads engineered crossed 180,000 organic downloads in under two months. Flawless Bluetooth sensor pairing, zero battery drain, and 60fps gesture animations. You won't find this level of technical craft at standard agencies.",
    date: "Verified Client · Q2 2026",
  },
  {
    id: "review-4",
    name: "Julian Moretti",
    role: "Brand Director",
    company: "Veloce Luxury Motors",
    avatar: "/avatars/avatar-1.jpg",
    rating: 5,
    metricBadge: "Global Brand Rollout",
    service: "Brand Architecture & Typography",
    review:
      "From bespoke typography design tokens to our private showroom collateral, Trend Ads created a visual architecture that positioned us alongside European heritage brands. Inquiry conversion surged +210% post-rebrand.",
    date: "Verified Client · Q3 2026",
  },
  {
    id: "review-5",
    name: "Sarah Jenkins",
    role: "Chief Marketing Officer",
    company: "Hyperion Audio",
    avatar: "/avatars/avatar-2.jpg",
    rating: 5,
    metricBadge: "+410% Sales Spike",
    service: "Performance Video & TikTok Shop",
    review:
      "Their performance creative team moves at an astonishing pace. 40+ video hooks tested weekly, resulting in 4.8M viral impressions and a 410% sales surge in 60 days. They don't just run ads; they produce cultural checkout moments.",
    date: "Verified Client · Q2 2026",
  },
  {
    id: "review-6",
    name: "Aditya Nair",
    role: "Managing Director",
    company: "KeraOrganics Wellness",
    avatar: "/avatars/avatar-3.jpg",
    rating: 5,
    metricBadge: "5.1x Blended ROAS",
    service: "Regional Scaling & WhatsApp API",
    review:
      "Trend Ads deeply understands regional consumer behavior. Their vernacular Malayalam and English creative paired with automated WhatsApp re-orders doubled our customer lifetime value and delivered a 5.1x blended ROAS across South India & GCC.",
    date: "Verified Client · Q3 2026",
  },
  {
    id: "review-7",
    name: "Michael Chang",
    role: "Co-Founder & CTO",
    company: "Nova Cloud",
    avatar: "/avatars/avatar-1.jpg",
    rating: 5,
    metricBadge: "3.8x Conversion Lift",
    service: "Headless Developer Console",
    review:
      "They took our clunky legacy developer portal and transformed it into an instant-loading edge application. Trial-to-paid conversions jumped 3.8x in the first 30 days. Their code quality and design taste are second to none.",
    date: "Verified Client · Q3 2026",
  },
];
