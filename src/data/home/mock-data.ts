import { Memorial } from "@/interfaces/home/memorial.interface";
import { PricingPlan } from "@/interfaces/home/pricing.interface";
import { Testimonial } from "@/interfaces/home/testimonial.interface";
import { BlogPost } from "@/interfaces/home/blog.interface";

export const MOCK_MEMORIALS: Memorial[] = [
  {
    id: "1",
    name: "Eleanor Grace Smith",
    birthDate: "1942-05-14",
    passingDate: "2023-11-02",
    coverImage: "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?q=80&w=2000&auto=format&fit=crop",
    avatarImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
    tributeCount: 142,
    visitorCount: 1205,
    category: "Mother",
    shortBio: "A loving mother, grandmother, and avid gardener whose kindness touched everyone.",
  },
  {
    id: "2",
    name: "Robert James Wilson",
    birthDate: "1955-08-22",
    passingDate: "2024-01-15",
    coverImage: "https://images.unsplash.com/photo-1444491741275-3747c53c99b4?q=80&w=2000&auto=format&fit=crop",
    avatarImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
    tributeCount: 89,
    visitorCount: 840,
    category: "Veteran",
    shortBio: "A decorated veteran and beloved father who lived a life of honor and dedication.",
  },
  {
    id: "3",
    name: "Sarah Jenkins",
    birthDate: "1988-03-10",
    passingDate: "2022-07-19",
    coverImage: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=2000&auto=format&fit=crop",
    avatarImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop",
    tributeCount: 320,
    visitorCount: 4500,
    category: "Friend",
    shortBio: "An inspiring artist whose vibrant spirit lives on through her beautiful creations.",
  },
];

export const MOCK_PRICING: PricingPlan[] = [
  {
    id: "free",
    name: "Basic Tribute",
    price: 0,
    interval: "lifetime",
    description: "A beautiful, forever-free memorial to honor your loved one.",
    features: [
      "1 Memorial Page",
      "Standard Theme",
      "Up to 50 Tributes",
      "Standard Image Gallery (10 photos)",
    ],
  },
  {
    id: "premium",
    name: "Premium Legacy",
    price: 12,
    interval: "month",
    description: "Advanced features and infinite storage to preserve their full story.",
    features: [
      "Unlimited Memorial Pages",
      "Premium Custom Themes",
      "Unlimited Tributes & Stories",
      "Unlimited HD Photos & Videos",
      "Co-admin Collaboration",
    ],
    recommended: true,
  },
  {
    id: "lifetime",
    name: "Forever Premium",
    price: 299,
    interval: "lifetime",
    description: "One-time payment for lifetime access to all premium features.",
    features: [
      "Everything in Premium Legacy",
      "No Recurring Subscriptions",
      "Priority Support",
      "Custom Domain Name (1 year)",
      "Printed Memorial Book",
    ],
  },
];

export const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    authorName: "Michael T.",
    authorRole: "Son",
    authorAvatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop",
    content: "Tribute gave my family a beautiful, centralized place to mourn, celebrate, and remember my mother. The platform is so intuitive and respectful.",
    rating: 5,
  },
  {
    id: "2",
    authorName: "Emily R.",
    authorRole: "Wife",
    authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
    content: "Being able to invite friends from across the globe to share their stories about John has brought me so much comfort during this difficult time.",
    rating: 5,
  },
  {
    id: "3",
    authorName: "David L.",
    authorRole: "Brother",
    authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
    content: "The unlimited photo gallery allowed us to archive our entire family history. It’s more than a memorial; it’s a living legacy.",
    rating: 5,
  },
];

export const MOCK_BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "Navigating the First Year of Grief",
    excerpt: "Practical advice and emotional guidance on getting through the difficult milestones of the first 365 days after a loss.",
    coverImage: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?q=80&w=1000&auto=format&fit=crop",
    category: "Grief Support",
    publishedAt: "2024-02-10",
    readTimeMinutes: 5,
    authorName: "Dr. Sarah Jenkins",
    authorAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "2",
    title: "How to Write a Meaningful Eulogy",
    excerpt: "A step-by-step guide to organizing your thoughts and honoring your loved one with a speech that truly captures their essence.",
    coverImage: "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=1000&auto=format&fit=crop",
    category: "Guides",
    publishedAt: "2024-01-22",
    readTimeMinutes: 7,
    authorName: "Mark Robinson",
    authorAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "3",
    title: "Digital Legacies: Preserving Memories Online",
    excerpt: "Why creating an online memorial space is becoming an essential part of the modern grieving and remembrance process.",
    coverImage: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1000&auto=format&fit=crop",
    category: "Technology",
    publishedAt: "2023-12-05",
    readTimeMinutes: 4,
    authorName: "Emily Carter",
    authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
  },
];
