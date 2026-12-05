import React, { useState, useEffect } from 'react';
import HeroSection from './HeroSection';
import FeaturedVideoSection from './FeaturedVideoSection';
import CustomerStoriesSection from './CustomerStoriesSection';
import TrustInNumbersSection from './TrustInNumbersSection';
import VideoModal from './VideoModal';

export default function TestimonialsPage() {
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleWatchStoriesClick = () => {
    const el = document.getElementById('featured-story-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#141414] font-montserrat antialiased selection:bg-[#C49D55] selection:text-white relative">
      
      {/* 1. HERO SECTION */}
      <HeroSection onWatchStoriesClick={handleWatchStoriesClick} />

      {/* 2. FEATURED VIDEO TESTIMONIAL SECTION */}
      <FeaturedVideoSection onPlayVideo={(story) => setSelectedVideo(story)} />

      {/* 3. CUSTOMER STORIES SECTION */}
      <CustomerStoriesSection />

      {/* 4. TRUST IN NUMBERS SECTION */}
      <TrustInNumbersSection />

      {/* VIDEO MODAL */}
      <VideoModal
        isOpen={Boolean(selectedVideo)}
        onClose={() => setSelectedVideo(null)}
        videoStory={selectedVideo}
      />
    </div>
  );
}
