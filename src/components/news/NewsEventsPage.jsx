import React, { useState, useEffect } from 'react';
import NewsHeroBanner from './NewsHeroBanner';
import FeaturedNewsSection from './FeaturedNewsSection';
import LatestNewsGrid from './LatestNewsGrid';
import UpcomingEventsSection from './UpcomingEventsSection';
import NewsNewsletterSection from './NewsNewsletterSection';
import NewsDetailModal from './NewsDetailModal';
import ImageLightboxModal from '../common/ImageLightboxModal';
import { ArrowUp } from 'lucide-react';

export default function NewsEventsPage({ onOpenEnquire, onNavigateHome }) {
  const [selectedNews, setSelectedNews] = useState(null);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const featuredNews = {
    id: 'feat-news-1',
    title: 'United Infracity Announces Next-Gen ₹1,200 Cr Smart Integrated Township Project in Cyber Corridor',
    category: 'MAJOR LAUNCH',
    date: 'August 11, 2026',
    location: 'Gurugram Metro Belt',
    image: '/images/extff.webp',
    description: 'United Infracity Private Limited unveils its flagship 75-acre integrated township, featuring zero-carbon residences, Grade-A commercial suites, and a 10-acre private botanical park.'
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1C1A] font-montserrat antialiased selection:bg-[#C6A15B] selection:text-white relative">
      
      {/* 1. HERO BANNER */}
      <NewsHeroBanner />

      {/* 2. FEATURED NEWS SECTION */}
      <FeaturedNewsSection
        featuredNews={featuredNews}
        onSelectNews={(item) => setSelectedNews(item)}
      />

      {/* 3. BRAND & LIFESTYLE CAMPAIGNS */}
      <LatestNewsGrid
        onOpenLightbox={(img) => setSelectedGalleryImage(img)}
      />

      {/* 4. UPCOMING EVENTS TIMELINE */}
      <UpcomingEventsSection
        onRegisterEvent={(evt) => onOpenEnquire && onOpenEnquire()}
      />

      {/* 6. NEWSLETTER SUBSCRIPTION SECTION */}
      <NewsNewsletterSection />

      {/* NEWS DETAIL MODAL */}
      <NewsDetailModal
        isOpen={Boolean(selectedNews)}
        onClose={() => setSelectedNews(null)}
        selectedNews={selectedNews}
      />

      {/* IMAGE LIGHTBOX MODAL */}
      <ImageLightboxModal
        isOpen={Boolean(selectedGalleryImage)}
        onClose={() => setSelectedGalleryImage(null)}
        selectedImage={selectedGalleryImage}
      />
    </div>
  );
}
