
import React from 'react';
import { 
  BookOpen, 
  Users, 
  Target, 
  ClipboardCheck
} from 'lucide-react';
import { Course, Testimonial, Feature } from './types';

export const BUSINESS_INFO = {
  name: "OMV Academy",
  hindiName: "ओएमवी अकादमी",
  rating: "5.0",
  reviewsCount: "54",
  displayPhone: "+91 98765 43210",
  phoneLink: "tel:+919876543210",
  whatsappLink: "https://wa.me/919876543210",
  address: "E-275, near Central School, Block E, Tagore Garden, Tagore Garden Extension, New Delhi, Delhi, 110027",
  timings: "Open · Closes 10:00 PM",
  googleMapsLink: "https://www.google.com/maps/dir//OMV+Academy+E+275,+near+Central+School,+Block+E,+Tagore+Garden,+Tagore+Garden+Extension,+New+Delhi,+Delhi+110027",
  faculty: "Mohit Sir"
};

export const STATS = [
  { label: 'Students Mentored', value: '500+' },
  { label: 'Success Rate', value: '98%' },
  { label: 'Expert Faculty', value: '15+' },
  { label: 'Average Rating', value: '5.0', isRating: true }
];

export const FEATURES: Feature[] = [
  {
    id: '1',
    title: 'Expert Faculty',
    description: 'Learn from experienced educators like Mohit Sir who are masters in their fields.',
    icon: <Users className="w-6 h-6 text-blue-600" />
  },
  {
    id: '2',
    title: 'Personal Attention',
    description: 'Small batch sizes ensuring no student gets left behind and every doubt is cleared.',
    icon: <Target className="w-6 h-6 text-blue-600" />
  },
  {
    id: '3',
    title: 'Best Teaching Skills',
    description: 'Highly appreciated teaching methods focusing on building core conceptual knowledge.',
    icon: <BookOpen className="w-6 h-6 text-blue-600" />
  },
  {
    id: '4',
    title: 'Excellence Academic',
    description: 'Always encouraging students towards study to achieve top excellence marks.',
    icon: <ClipboardCheck className="w-6 h-6 text-blue-600" />
  }
];

export const COURSES = [
  {
    id: 'tuition',
    tag: 'SCHOOL LEVEL',
    title: 'Class 10-12 Tuition',
    description: 'Comprehensive coaching for Science, Commerce, and Arts streams focusing on board exam success.',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'entrance',
    tag: 'COMPETITIVE',
    title: 'Entrance Exam Prep',
    description: 'Specialized coaching for JEE, NEET, and other competitive entrance examinations with test series.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'foundation',
    tag: 'EARLY STAGE',
    title: 'Foundation Courses',
    description: 'Building strong basics for Class 6-9 students to ensure a smooth transition to higher studies.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Deepu Verma',
    role: '2 reviews',
    text: '“Excellence Academic, Sir always encouraged to the students towards study and also gives best education to the students and also I got excellences marks by joining in omv academy.”',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=deepu'
  },
  {
    id: '2',
    name: 'Kailash kumar',
    role: '3 reviews',
    text: '“My overall experience is very good. The knowledge given by Mohit Sir is very helpful to me. Best teaching skills, best teacher.”',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=kailash'
  },
  {
    id: '3',
    name: 'Manmeet Singh',
    role: '3 reviews',
    text: '“Great Academy and great teacher always encourage students towards study ❤️. Very friendly environment and polite teachers.”',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=manmeet'
  }
];
