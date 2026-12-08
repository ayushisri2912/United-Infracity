import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CustomerGallerySection from '../components/testimonials/CustomerGallerySection';
import CtaSection from '../components/testimonials/CtaSection';
import ImageLightboxModal from '../components/common/ImageLightboxModal';
import { useModal } from '../context/ModalContext';
import { UNITED_ORCHID_HEIGHTS_ROUTE } from '../constants/routes';

export default function Gallery() {
  const { openEnquire } = useModal();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Gallery | United Infracity Pvt. Ltd.';
    window.scrollTo({ top: 0, behavior: 'smooth' });

    return () => {
      document.title = previousTitle;
    };
  }, []);

  const handleExploreProjectsClick = () => {
    navigate(UNITED_ORCHID_HEIGHTS_ROUTE);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F8F6F1] text-[#141414] font-montserrat antialiased selection:bg-[#C49D55] selection:text-white relative">
      {/* 1. CUSTOMER GALLERY MASONRY SECTION */}
      <CustomerGallerySection onSelectImage={(img) => setSelectedImage(img)} />

      {/* 2. CALL TO ACTION SECTION */}
      <CtaSection
        onExploreProjectsClick={handleExploreProjectsClick}
        onOpenEnquire={openEnquire}
      />

      {/* IMAGE LIGHTBOX MODAL */}
      <ImageLightboxModal
        isOpen={Boolean(selectedImage)}
        onClose={() => setSelectedImage(null)}
        selectedImage={selectedImage}
      />
    </div>
  );
}
