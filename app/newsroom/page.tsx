import React from 'react';
import NewsroomHero from './components/NewsroomHero';
import FeaturedStories from './components/FeaturedStories';
import SocialHighlights from './components/SocialHighlights';
import Publications from './components/Publications';
import MediaInquiries from './components/MediaInquiries';
import ArchiveStories from './components/ArchiveStories';
import BrowseNews from './components/BrowseNews';

export default function NewsroomPage() {
  return (
    <main className="min-h-screen bg-[#FFFBF7]">
      {/* 1. Header Hero Banner Section */}
      <NewsroomHero />

      {/* 2. Interactive Tabbed Content Grid Container */}
      <FeaturedStories />

      {/* 3. Social Media Feed Highlights Grid */}
      <SocialHighlights />

      {/* 4. Leading Publications Review Grid */}
      <Publications />

      {/* 5. Contact / Booking Media Outreach Banner */}
      <MediaInquiries />

      {/* 6. Product Launch and Partnership Archive */}
      <ArchiveStories />

      {/* 7. Comprehensive Categorized Document Directory */}
      <BrowseNews />
    </main>
  );
}