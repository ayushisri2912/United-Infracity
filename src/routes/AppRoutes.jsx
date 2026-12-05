import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Loader from '../components/common/Loader';

import Home from '../pages/Home';

// Lazy-loaded sub-pages for route code splitting
const About = lazy(() => import('../pages/About'));
const Mentor = lazy(() => import('../pages/Mentor'));
const Management = lazy(() => import('../pages/Management'));
const ResidentialProjects = lazy(() => import('../pages/ResidentialProjects'));
const CommercialProjects = lazy(() => import('../pages/CommercialProjects'));
const TownshipProjects = lazy(() => import('../pages/TownshipProjects'));
const GovernmentProjects = lazy(() => import('../pages/GovernmentProjects'));
const Testimonials = lazy(() => import('../pages/Testimonials'));
const Blog = lazy(() => import('../pages/Blog'));
const Gallery = lazy(() => import('../pages/Gallery'));
const NewsEvents = lazy(() => import('../pages/NewsEvents'));
const Contact = lazy(() => import('../pages/Contact'));
const NotFound = lazy(() => import('../pages/NotFound'));

export default function AppRoutes() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="about/mentor" element={<Mentor />} />
          <Route path="about/management" element={<Management />} />
          <Route path="projects/residential" element={<ResidentialProjects />} />
          <Route path="projects/commercial" element={<CommercialProjects />} />
          <Route path="united-orchid-heights" element={<TownshipProjects />} />
          <Route path="projects/township" element={<Navigate to="/united-orchid-heights" replace />} />
          <Route path="projects/united-township" element={<Navigate to="/united-orchid-heights" replace />} />
          <Route path="united-township" element={<Navigate to="/united-orchid-heights" replace />} />
          <Route path="projects/government" element={<GovernmentProjects />} />
          <Route path="testimonials" element={<Testimonials />} />
          <Route path="blogs" element={<Blog />} />
          <Route path="blog" element={<Navigate to="/blogs" replace />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="media-coverages" element={<NewsEvents />} />
          <Route path="news-events" element={<Navigate to="/media-coverages" replace />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
