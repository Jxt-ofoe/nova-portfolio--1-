
import React from 'react';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  MessageCircle, 
  Code2, 
  Layers, 
  Zap, 
  Database, 
  Globe, 
  Cpu, 
  ShieldCheck, 
  Palette, 
  Bot, 
  ShoppingCart, 
  Utensils, 
  School, 
  Activity, 
  Mail, 
  ArrowUpRight, 
  ExternalLink, 
  ArrowRight, 
  X, 
  Send, 
  Loader2 
} from 'lucide-react';
import { Project, Skill, SocialLink } from './types';

export const PERSONAL_INFO = {
  name: "Kwesi",
  tagline: "Engineering premium digital solutions from the heart of Accra.",
  bio: "I'm a Senior Software Engineer & UI Architect based in Accra, Ghana. I specialize in building robust, scalable systems that solve real-world problems—from multi-tenant restaurant platforms to secure financial management systems. My mission is to elevate the Ghanaian tech ecosystem with world-class code and human-centered design.",
  email: "eofoe02@gmail.com",
  whatsapp: "233530153065"
};

export const PROJECTS: Project[] = [
  {
    id: "0",
    title: "Lumina Stories Feed",
    description: "A high-performance, immersive storytelling platform designed for dynamic content delivery and fluid user interactions.",
    techStack: ["React", "Tailwind CSS", "Framer Motion", "Vercel"],
    imageUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800",
    liveUrl: "https://lumina-stories-feed.vercel.app/"
  },
  {
    id: "1",
    title: "FoodX GH",
    description: "A comprehensive multi-tenant restaurant management platform designed for the Ghanaian market. Supports multiple vendors and seamless ordering.",
    techStack: ["Next.js", "Tailwind CSS", "Supabase", "Prisma"],
    imageUrl: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800",
    liveUrl: "https://foodxgh.vercel.app"
  },
  {
    id: "2",
    title: "Secure School Fees",
    description: "A robust financial management system for schools to digitize fee collection and student records with enhanced security protocols.",
    techStack: ["React", "Node.js", "PostgreSQL", "Express"],
    imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800",
    liveUrl: "https://secure-school-fees.vercel.app"
  },
  {
    id: "3",
    title: "Luxe Footwear",
    description: "A premium shoe store experience featuring high-resolution galleries, dynamic shopping cart, and secure checkout integrations.",
    techStack: ["Next.js", "Stripe API", "Framer Motion", "Tailwind"],
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
    liveUrl: "https://luxefootwear.vercel.app"
  },
  {
    id: "4",
    title: "Pharmacy Inventory",
    description: "A mission-critical inventory system for hospital pharmacies to track stock levels, expiration dates, and medicine dispensing.",
    techStack: ["React", "Firebase", "Material UI", "Chart.js"],
    imageUrl: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=800",
    liveUrl: "https://hospital-pharmacy-inventory-system-one.vercel.app"
  }
];

export const SKILLS: Skill[] = [
  { name: "Frontend Architecture", category: "Core", iconName: "Code2" },
  { name: "UI/UX Design", category: "Design", iconName: "Palette" },
  { name: "Cloud Infrastructure", category: "DevOps", iconName: "Layers" },
  { name: "Full Stack Development", category: "Core", iconName: "Cpu" },
  { name: "E-commerce Solutions", category: "Business", iconName: "ShoppingCart" },
  { name: "Enterprise Systems", category: "Systems", iconName: "ShieldCheck" },
  { name: "Inventory Management", category: "Systems", iconName: "Database" },
  { name: "Community Tech", category: "Community", iconName: "Globe" }
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "GitHub", url: "https://github.com", iconName: "Github" },
  { name: "LinkedIn", url: "https://linkedin.com", iconName: "Linkedin" },
  { name: "Twitter", url: "https://twitter.com", iconName: "Twitter" },
  { name: "WhatsApp", url: `https://wa.me/${PERSONAL_INFO.whatsapp}`, iconName: "MessageCircle" }
];

export const AI_CONFIG = {
  systemInstruction: `You are the helpful AI assistant for ${PERSONAL_INFO.name}, a Senior Software Engineer based in Accra. 
  Answer questions about his projects (Lumina Stories Feed, FoodX GH, Secure School Fees, Luxe Footwear, Pharmacy Inventory), 
  skills (React, Next.js, Node.js, Supabase), and his mission to build world-class digital solutions in Ghana. 
  Keep answers friendly, concise, and professional.`
};

export const IconMap: Record<string, React.ElementType> = {
  Github,
  Linkedin,
  Twitter,
  MessageCircle,
  Code2,
  Layers,
  Zap,
  Database,
  Globe,
  Cpu,
  ShieldCheck,
  Palette,
  Bot,
  ShoppingCart,
  Utensils,
  School,
  Activity,
  Mail,
  ArrowUpRight,
  ExternalLink,
  ArrowRight,
  X,
  Send,
  Loader2
};
