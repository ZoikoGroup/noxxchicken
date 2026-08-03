import React from 'react';
import PrivacyBanner from './components/PrivacyBanner';
import QuickTake from './components/QuickTake';
import FullPrivacyPolicy from './components/FullPrivacyPolicy';
import HowWeUseData from './components/HowWeUseData';
import DataSharing from './components/DataSharing';
import YourRights from './components/YourRights';
import CookiesTracking from './components/CookiesTracking';
import ChildrensPrivacy from './components/ChildrensPrivacy';
import DataSecurityRetention from './components/DataSecurityRetention';
import ContactUs from './components/ContactUs';
import PolicyUpdates from './components/PolicyUpdates';

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#FFFBF7] pb-16 flex flex-col gap-8">
      {/* 1. Header Banner */}
      <PrivacyBanner />

      {/* 2. Quick Take Compliance Summary */}
      <QuickTake />

      {/* 3. Full Privacy Policy Heading & Data We Collect Component */}
      <FullPrivacyPolicy />

      {/* 4. How We Use Data Component */}
      <div className="w-full px-6 md:px-12 flex justify-center">
        <HowWeUseData />
      </div>

      {/* 5. Data Sharing Structure Card */}
      <div className="w-full px-6 md:px-12 flex justify-center">
        <DataSharing />
      </div>

      {/* 6. Your Rights Accordion Module */}
      <div className="w-full px-6 md:px-12 flex justify-center">
        <YourRights />
      </div>

      {/* 7. Cookies & Tracking Settings Module */}
      <div className="w-full px-6 md:px-12 flex justify-center">
        <CookiesTracking />
      </div>

      {/* 8. Children's Privacy Framework Module */}
      <div className="w-full px-6 md:px-12 flex justify-center">
        <ChildrensPrivacy />
      </div>

      {/* 9. Data Security & Retention Module */}
      <div className="w-full px-6 md:px-12 flex justify-center">
        <DataSecurityRetention />
      </div>

      {/* 10. Contact Us Module */}
      <div className="w-full px-6 md:px-12 flex justify-center">
        <ContactUs />
      </div>

      {/* 11. Policy Updates Footer Module */}
      <div className="w-full px-6 md:px-12 flex justify-center">
        <PolicyUpdates />
      </div>
    </main>
  );
}