import React, { useState, useEffect } from 'react';
import BlogHeroBanner from './BlogHeroBanner';
import FeaturedArticleSection from './FeaturedArticleSection';
import PopularTopicsSection from './PopularTopicsSection';
import LatestArticlesSection from './LatestArticlesSection';
import NewsletterCtaSection from './NewsletterCtaSection';
import ArticleDetailModal from './ArticleDetailModal';
import { ArrowUp } from 'lucide-react';

export default function BlogPage({ onOpenEnquire, onNavigateHome }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const categories = [
    'All',
    'Location & Connectivity',
    'Luxury Homes',
    'Investment',
    'Architecture',
    'Construction',
    'Township',
    'Commercial',
    'Infrastructure',
    'Lifestyle'
  ];

  const featuredArticle = {
    id: 'featured-1',
    title: 'The Architectural Future of Gated Townships: Blending Sustainability with High-End Opulence',
    category: 'Township',
    date: 'August 10, 2026',
    readTime: '7 min read',
    excerpt: 'Exploring how next-generation smart infrastructure, private green belts, and zero-carbon building materials are redefining luxury living across modern Indian metropolitan corridors.',
    author: 'Anand V. Singhania',
    image: '/images/bird eye.webp'
  };

  const blogArticles = [
    {
      id: 'blog-1',
      title: 'Why Real Estate Assets Remain the Strongest Hedges for Ultra High-Net-Worth Portfolios',
      category: 'Investment',
      date: 'August 05, 2026',
      readTime: '5 min read',
      excerpt: 'An analysis of capital growth trajectories, rental yields, and wealth preservation through Grade-A commercial towers and prime luxury residences.',
      author: 'Rajesh Malhotra',
      image: '/images/night1.webp'
    },
    {
      id: 'blog-2',
      title: 'Biophilic Interior Architecture: Bringing Nature into Ultra-Luxury Sky Villas',
      category: 'Architecture',
      date: 'July 28, 2026',
      readTime: '6 min read',
      excerpt: 'Discover how double-height indoor gardens, dynamic natural lighting cascades, and organic stone finishes enhance wellness and cognitive calm in urban residences.',
      author: 'Priya Nambiar',
      image: '/images/dwg 2.webp'
    },
    {
      id: 'blog-3',
      title: 'Grade-A Commercial Workspaces: Defining Corporate Prestige in 2026',
      category: 'Commercial',
      date: 'July 21, 2026',
      readTime: '4 min read',
      excerpt: 'How modern business parks with LEED Gold certification, smart access control, and sky lounges are attracting Fortune 500 enterprises.',
      author: 'Vikramaditya Oberoi',
      image: '/images/ff1 (1).webp'
    },
    {
      id: 'blog-4',
      title: 'Engineering Timeless Structures: Seismic Safety & Advanced Post-Tensioned Concrete',
      category: 'Construction',
      date: 'July 14, 2026',
      readTime: '8 min read',
      excerpt: 'A deep technical dive into structural engineering innovations ensuring 100+ year durability for high-rise towers and luxury mansard roofs.',
      author: 'Dr. Kabir Mehta',
      image: '/images/holiday-in.webp'
    },
    {
      id: 'blog-5',
      title: 'The Rise of Private Concierge & Clubhouse Amenities in Luxury Condominiums',
      category: 'Lifestyle',
      date: 'July 02, 2026',
      readTime: '5 min read',
      excerpt: 'From private temperature-controlled infinity pools to Michelin-star private dining rooms: what today’s elite homeowners expect.',
      author: 'Sunita Verma',
      image: '/images/pool.webp'
    },
    {
      id: 'blog-6',
      title: 'Smart Transit Infrastructure: How Expressways & Metro Extensions Drive Suburban Property Values',
      category: 'Infrastructure',
      date: 'June 25, 2026',
      readTime: '6 min read',
      excerpt: 'Examining the economic ripple effects of regional rapid transit lines on suburban luxury townships and integrated commercial hubs.',
      author: 'Arvind Roy',
      image: '/images/airport.webp'
    },
    {
      id: 'blog-7',
      title: 'Designing Multigenerational Estates: Spatial Privacy Meets Family Togetherness',
      category: 'Luxury Homes',
      date: 'June 18, 2026',
      readTime: '7 min read',
      excerpt: 'Floor plan strategies that seamlessly balance independent guest wings, private master suites, and expansive communal garden terraces.',
      author: 'Anand V. Singhania',
      image: '/images/living-room.webp'
    },
    {
      id: 'blog-8',
      title: 'Why Vrindavan Yojana Is an Emerging Residential Destination in Lucknow',
      category: 'Location & Connectivity',
      readTime: '4 min read',
      excerpt: 'Seamless proximity to Shaheed Path, CCS International Airport, leading hospitals, schools, and major retail hubs shapes Vrindavan Yojana as a well-connected residential address.',
      author: 'United Infracity',
      image: '/images/gate.webp',
      content: {
        lead: 'Situated along Vrindavan Yojana Phase-1 in Lucknow, United Orchid Heights places residents within effortless reach of the city’s key transit corridors, healthcare institutions, educational campuses, and lifestyle destinations.',
        paragraphs: [
          'Urban homebuyers increasingly prioritize neighbourhoods that reduce daily commute time while preserving a calm residential environment. Vrindavan Yojana Phase-1 stands out for its direct access to Shaheed Path—just 5 minutes away—connecting residents smoothly across Lucknow.',
          'For frequent flyers and daily commuters, Transport Nagar Metro Station is approximately 10 minutes away and Chaudhary Charan Singh (CCS) International Airport can be reached in 15 minutes. Essential civic infrastructure surrounds the micro-market, including SGPGI, Medanta Hospital, and Wellsun Medicity within a 10-minute drive.'
        ],
        quote: 'A well-connected address brings work, education, healthcare, and everyday convenience closer to family life.',
        subheading: 'Everyday Accessibility & Neighbourhood Highlights',
        closingParagraph: 'Families at United Orchid Heights (Plot No. 6C/GH-2, Vrindavan Yojana Phase-1, Lucknow) also benefit from established schools and leisure destinations nearby, making daily routines smooth and well-balanced.',
        takeawaysTitle: 'Verified Connectivity Highlights',
        takeaways: [
          { label: 'Transit & Travel', text: 'Shaheed Path (5 min), Transport Nagar Metro (10 min), and CCS International Airport (15 min).' },
          { label: 'Healthcare Access', text: 'SGPGI (Sanjay Gandhi PGIMS), Medanta Hospital, and Wellsun Medicity within 10 minutes.' },
          { label: 'Education & Leisure', text: 'Lucknow Public School (7 min), DPS Eldeco (10 min), Lulu Mall (15 min), Ekana Cricket Stadium (15 min), and Phoenix Palassio Mall (20 min).' }
        ]
      }
    },
    {
      id: 'blog-9',
      title: 'Beyond Four Walls: The Art of Modern Living at United Orchid Heights',
      category: 'Lifestyle',
      readTime: '5 min read',
      excerpt: 'Thoughtfully planned 3 BHK and 3 BHK + S residences paired with a swimming pool, clubhouse, fitness studio, kids’ park, and landscaped spaces.',
      author: 'United Infracity',
      image: '/images/ff.webp',
      content: {
        lead: 'Modern residential living extends well beyond apartment interiors—it encompasses natural daylight, thoughtful spatial planning, and shared lifestyle spaces that enrich everyday routines.',
        paragraphs: [
          'Spread across 5,301 sq. m., United Orchid Heights comprises 180 thoughtfully designed residences across a 15-storey residential tower. Designed around spacious 3 BHK and 3 BHK + S configurations, each home is planned for comfort, ventilation, and contemporary family living.',
          'Within the gated community, residents have access to curated leisure and wellness facilities—including a swimming pool, modern gymnasium and fitness studio, indoor games, a grand clubhouse, banquet hall, and a dedicated kids’ park amidst landscaped surroundings.'
        ],
        quote: 'Thoughtfully designed spaces bring light, comfort, and everyday ease together for modern families.',
        subheading: 'Amenities Designed Around Everyday Living',
        closingParagraph: 'Registered under UP-RERA (UPRERAPRJ593231/11/2026), United Orchid Heights pairs its residential planning with practical conveniences such as dedicated car parking, EV charging support, DG power backup, and CCTV security.',
        takeawaysTitle: 'Project & Lifestyle Overview',
        takeaways: [
          { label: 'Residential Scale', text: '180 residences in a single 15-storey tower spread across 5,301 sq. m., offering 3 BHK and 3 BHK + S layouts.' },
          { label: 'Leisure & Wellness', text: 'Swimming pool, clubhouse, fitness studio, indoor games, banquet hall, and kids’ park.' },
          { label: 'Everyday Infrastructure', text: 'Dedicated car parking, EV charging points, DG power backup, and 24/7 CCTV security.' }
        ]
      }
    }
  ];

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

  const filteredArticles = activeCategory === 'All'
    ? blogArticles
    : blogArticles.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1C1A] font-montserrat antialiased selection:bg-[#C6A15B] selection:text-white relative">
      
      {/* 1. HERO BANNER */}
      <BlogHeroBanner />

      {/* 2. FEATURED ARTICLE SECTION */}
      <FeaturedArticleSection 
        featuredArticle={featuredArticle} 
        onSelectArticle={(art) => setSelectedArticle(art)}
      />

      {/* 3. POPULAR TOPICS CATEGORY FILTER */}
      <PopularTopicsSection 
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => setActiveCategory(cat)}
      />

      {/* 4. LATEST ARTICLES GRID */}
      <LatestArticlesSection 
        articles={filteredArticles}
        onSelectArticle={(art) => setSelectedArticle(art)}
      />

      {/* 5. NEWSLETTER CTA SECTION */}
      <NewsletterCtaSection />

      {/* ARTICLE DETAIL MODAL */}
      <ArticleDetailModal
        isOpen={Boolean(selectedArticle)}
        onClose={() => setSelectedArticle(null)}
        article={selectedArticle}
      />
    </div>
  );
}
