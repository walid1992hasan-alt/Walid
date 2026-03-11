/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VideoSection } from './components/VideoSection';
import { PhotoGallery } from './components/PhotoGallery';
import { NewsSection } from './components/NewsSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen">
      <div className="atmosphere" />
      
      <Navbar />
      
      <main>
        <Hero />
        
        <div className="max-w-7xl mx-auto">
          <VideoSection />
          <PhotoGallery />
          <NewsSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}
