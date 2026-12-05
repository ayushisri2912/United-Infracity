import React, { useEffect } from 'react';
import TestimonialsPage from '../components/testimonials/TestimonialsPage';

export default function Testimonials() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Testimonials | United Infracity Pvt. Ltd.';
    window.scrollTo({ top: 0, behavior: 'smooth' });

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return <TestimonialsPage />;
}
