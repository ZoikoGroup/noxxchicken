import React from 'react';
import DeliverySection from './components/DeliverySection';
import NoxxAppPromo from './components/NoxxAppPromo';
import PickupSection from './components/PickupSection';
import PreferredServiceSection from './components/PreferredServiceSection';
import DeliveryLocationSection from './components/DeliveryLocationSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* 1. Delivery & Partner Section */}
      <DeliverySection />

      {/* 2. Order with Noxx App Promo Banner */}
      <NoxxAppPromo />

      {/* 3. Prefer Pickup Section */}
      <PickupSection />

      {/* 4. Preferred Service Partner Cards */}
      <PreferredServiceSection />

      {/* 5. Location Detector / Manual Selection Section */}
      <DeliveryLocationSection />
    </main>
  );
}