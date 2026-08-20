import React from 'react';

const cookieTypes = [
  {
    title: 'Essential Cookies',
    badge: '(always active)',
    items: [
      'Keep cart items saved during your session',
      'Enable login and secure checkout processes',
    ],
  },
  {
    title: 'Performance & Analytics Cookies',
    badge: null,
    items: [
      'Show us which pages are most used',
      'Help us understand site performance',
      'Example: Google Analytics (expires after 13 months)',
    ],
  },
  {
    title: 'Functional Cookies',
    badge: null,
    items: [
      'Remember guest preferences (language, region)',
      'Improve your browsing experience (expires after 12 months)',
    ],
  },
  {
    title: 'Marketing & Advertising Cookies',
    badge: null,
    items: [
      'Used for targeted ads and promotions',
      'Activated only if you consent (expires after 13 months)',
    ],
  },
];

export default function PlainLanguageOverview() {
  return (
    <section className="w-full px-4 md:px-10 py-4">
      <div className="max-w-[1360px] mx-auto">
        {/* Main Overview Card */}
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl shadow-[0px_4px_12px_0px_rgba(255,140,0,0.08)] border-l-[6px] border-amber-500 p-8 md:p-10 mb-8">
          <h2 className="text-red-600 text-3xl font-semibold                         leading-10 mb-4">
            Plain-Language Overview
          </h2>
          <p className="text-zinc-800 text-base font-normal                         leading-6 mb-3">
            Cookies are small text files placed on your device. Some are essential for Noxx to work; others help us improve or personalize your experience. You can change your choices anytime.
          </p>
          <p className="text-zinc-800 text-base font-normal                         leading-6">
            This policy applies to NoxxChicken.com, the Noxx app, and our digital ordering platforms.
          </p>
        </div>

        {/* Types of Cookies */}
        <div className="bg-yellow-50 rounded-xl border border-neutral-200 p-8 md:p-10 mb-8">
          <h2 className="text-red-600 text-3xl font-semibold                         leading-10 mb-8">
            Types of Cookies
          </h2>
          <div className="flex flex-col gap-6">
            {cookieTypes.map((cookie, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-neutral-50 to-white rounded-lg border-2 border-neutral-200 p-6 md:p-8"
              >
                <div className="flex items-center gap-3 mb-5">
                  <h3 className="text-red-600 text-2xl font-bold                         leading-8">
                    {cookie.title}
                  </h3>
                  {cookie.badge && (
                    <span className="bg-gradient-to-br from-yellow-50 to-orange-50 text-amber-500 text-sm font-medium                         leading-5 px-3 py-1 rounded-[20px] border border-orange-200">
                      {cookie.badge}
                    </span>
                  )}
                </div>
                <ul className="flex flex-col gap-2 ml-2">
                  {cookie.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-zinc-800 text-base font-normal                         leading-6">
                        &nbsp;
                      </span>
                      <span className="text-zinc-800 text-base font-normal                         leading-6">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* How You Control Cookies */}
        <div className="bg-gradient-to-br from-sky-50 to-slate-50 rounded-xl border-l-[6px] border-blue-600 p-8 md:p-10 mb-8">
          <h2 className="text-red-600 text-3xl font-semibold                         leading-10 mb-6">
            How You Control Cookies
          </h2>
          <div className="flex flex-col gap-6">
            {/* Consent Banner */}
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-lg border border-indigo-50 p-6">
              <h3 className="text-blue-600 text-xl font-bold                         leading-7 mb-4">
                Consent Banner
              </h3>
              <p className="text-base font-normal                         leading-6 mb-2">
                <span className="text-red-600 font-bold">EU/UK visitors:</span>{' '}
                <span className="text-zinc-800">
                  Choose &quot;Accept All,&quot; &quot;Reject All,&quot; or &quot;Manage Preferences&quot; when you first visit
                </span>
              </p>
              <p className="text-base font-normal                         leading-6">
                <span className="text-red-600 font-bold">USA/CCPA visitors:</span>{' '}
                <span className="text-zinc-800">
                  Access &quot;Do Not Sell or Share My Personal Information&quot; link
                </span>
              </p>
            </div>

            {/* Manage Preferences */}
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-lg border border-indigo-50 p-6">
              <h3 className="text-blue-600 text-xl font-bold                         leading-7 mb-4">
                Manage Preferences
              </h3>
              <p className="text-zinc-800 text-base font-normal                         leading-6 mb-4">
                Toggle cookie categories on or off based on your preferences. Essential cookies cannot be disabled as they&apos;re required for the site to function.
              </p>
              <button className="bg-red-600 text-white text-base font-semibold                         leading-6 px-8 py-3 rounded-lg shadow-[0px_2px_4px_0px_rgba(227,30,36,0.20)]">
                Cookie Settings
              </button>
            </div>

            {/* Change Anytime */}
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-lg border border-indigo-50 p-6">
              <h3 className="text-blue-600 text-xl font-bold                         leading-7 mb-3">
                Change Anytime
              </h3>
              <p className="text-zinc-800 text-base font-normal                         leading-6">
                Use the persistent &quot;Cookie Settings&quot; link in our website footer to update your preferences at any time.
              </p>
            </div>
          </div>
        </div>

        {/* Third-Party Cookies */}
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg border-l-4 border-amber-500 p-8 md:p-10 mb-8">
          <h2 className="text-red-600 text-3xl font-semibold                         leading-10 mb-4">
            Third-Party Cookies
          </h2>
          <p className="text-zinc-800 text-base font-normal                         leading-6 mb-3">
            Some cookies are placed by our analytics or advertising partners (Google, Meta). If you order via{' '}
            <span className="text-red-600 font-bold">UberEats, Just Eat, or DoorDash</span>, their apps and websites may set additional cookies.
          </p>
          <p className="text-zinc-800 text-base font-normal                         leading-6">
            Noxx is not responsible for third-party cookie handling — please review their privacy and cookie policies for more information.
          </p>
        </div>

        {/* Data Retention & Expiry */}
        <div className="bg-gradient-to-br from-green-100 to-green-50 rounded-lg border-l-4 border-green-600 p-8 md:p-10 mb-8">
          <h2 className="text-red-600 text-3xl font-semibold                         leading-10 mb-4">
            Data Retention &amp; Expiry
          </h2>
          <div className="flex flex-col gap-3 ml-2">
            <p className="text-base font-medium                         leading-6">
              <span className="text-red-600 font-bold">Session cookies:</span>{' '}
              <span className="text-zinc-800 font-medium">Expire when browser closes</span>
            </p>
            <p className="text-base font-medium                         leading-6">
              <span className="text-red-600 font-bold">Functional cookies:</span>{' '}
              <span className="text-zinc-800 font-medium">Expire in 12 months unless renewed</span>
            </p>
            <p className="text-base font-medium                         leading-6">
              <span className="text-red-600 font-bold">Analytics/marketing cookies:</span>{' '}
              <span className="text-zinc-800 font-medium">Expire in 13 months (EU law compliance)</span>
            </p>
          </div>
        </div>

        {/* Updates to Cookie Policy */}
        <div className="bg-gradient-to-br from-pink-100 to-pink-50 rounded-lg border-l-4 border-fuchsia-700 p-8 md:p-10 mb-8">
          <h2 className="text-red-600 text-3xl font-semibold                         leading-10 mb-4">
            Updates to Cookie Policy
          </h2>
          <p className="text-zinc-800 text-base font-normal                         leading-6">
            This policy is reviewed yearly. Significant changes will trigger a notice banner on your next visit to inform you of updates.
          </p>
        </div>

        {/* Contact for Cookie Matters */}
        <div className="bg-gradient-to-br from-sky-100 to-sky-50 rounded-lg border-l-4 border-sky-500 p-8 md:p-10 mb-8 text-center">
          <h2 className="text-red-600 text-3xl font-semibold                         leading-10 mb-4">
            Contact for Cookie Matters
          </h2>
          <p className="text-zinc-800 text-base font-normal                         leading-6">
            Questions about our cookie practices? Contact us at{' '}
            <a href="mailto:privacy@zoikofoods.com" className="text-red-600 text-base font-semibold                         leading-6 hover:underline">
              privacy@zoikofoods.com
            </a>
          </p>
        </div>

        {/* Important Notice */}
        <div className="bg-gradient-to-br from-red-50 to-neutral-50 rounded-lg border-l-[6px] border-red-500 p-6 md:p-8 mb-8">
          <h3 className="text-red-500 text-xl font-bold                         leading-7 mb-3">
            Important Notice
          </h3>
          <p className="text-red-900 text-sm font-medium                         leading-6">
            Disabling some cookies may affect site performance. We comply with GDPR/UK requirements for explicit opt-in and CCPA &quot;Do Not Sell or Share&quot; regulations.
          </p>
        </div>
      </div>
    </section>
  );
}
