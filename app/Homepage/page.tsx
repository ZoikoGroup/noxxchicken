import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';

export default function Page() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
    </main>
  );
}
