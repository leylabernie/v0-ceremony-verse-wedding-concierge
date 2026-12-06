"use client";

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

// This component handles reading the URL parameters
function ThankYouMessage() {
  const searchParams = useSearchParams();
  // This checks if your form passed a name (e.g., ?name=Sarah)
  const name = searchParams.get('name');
  const paymentComplete = searchParams.get('payment') === 'success';

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center px-4 py-20">
      <div className="max-w-lg text-center bg-white p-10 rounded-2xl shadow-lg border border-stone-200">
        <div className="text-5xl mb-4" aria-hidden="true">{paymentComplete ? '✓' : '💌'}</div>
        <h1 className="text-3xl font-bold text-stone-900 mb-4">
          {paymentComplete ? `Payment received${name ? `, ${name}` : ''}` : `Thank You${name ? `, ${name}` : ''}!`}
        </h1>
        {paymentComplete ? (
          <div className="text-stone-600 text-lg mb-8 leading-relaxed">
            <p>Your Stripe checkout is complete. Save the Stripe receipt or invoice if one is issued for your payment; Mini will follow up about the details you submitted.</p>
            <p className="mt-4">Questions? <a className="underline" href="mailto:bhamini@ceremonyverse.com">Email Mini</a> or <a className="underline" href="https://wa.me/12153419990">message on WhatsApp</a>.</p>
          </div>
        ) : (
          <p className="text-stone-600 text-lg mb-8 leading-relaxed">
            Follow the confirmation shown by the form you just completed. If you were asked to use WhatsApp or email,
            your request is not delivered until you send it through that option.
          </p>
        )}
        <Link
          href="/"
          className="inline-block bg-[#7a6841] hover:bg-[#6a5938] text-white font-semibold py-3 px-6 rounded-lg transition-colors"
        >
          Back to Homepage
        </Link>
      </div>
    </div>
  );
}

// The Suspense wrapper and "use client" directive fix the Vercel build error!
export function ThankYouPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-stone-500">Loading...</div>}>
      <ThankYouMessage />
    </Suspense>
  );
}
