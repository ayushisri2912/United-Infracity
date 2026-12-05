import React, { useEffect } from 'react';
import NewsEventsPage from '../components/news/NewsEventsPage';
import { useModal } from '../context/ModalContext';
import { useNavigate } from 'react-router-dom';

export default function NewsEvents() {
  const { openEnquire } = useModal();
  const navigate = useNavigate();

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Media Coverages | United Infracity Pvt. Ltd.';
    window.scrollTo({ top: 0, behavior: 'smooth' });

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <NewsEventsPage
      onOpenEnquire={openEnquire}
      onNavigateHome={() => {
        navigate('/');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
    />
  );
}
