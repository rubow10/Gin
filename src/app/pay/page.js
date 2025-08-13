"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";

export default function PayPage() {
  const headingRef = useRef(null);
  const stripeBox1 = useRef(null);
  const stripeBox2 = useRef(null);

  useEffect(() => {
    gsap.from(headingRef.current, {
      opacity: 0,
      y: -20,
      duration: 1,
      ease: "power2.out",
    });

    gsap.from(stripeBox1.current, {
      opacity: 0,
      y: 30,
      duration: 1,
      delay: 0.4,
      ease: "power2.out",
    });

    gsap.from(stripeBox2.current, {
      opacity: 0,
      y: 30,
      duration: 1,
      delay: 0.7,
      ease: "power2.out",
    });
  }, []);

  return (
    <main className="min-h-screen bg-gray-900 text-white flex flex-col items-center px-4 py-12">
      {/* Menu */}
      <nav className="w-full max-w-4xl mb-8 flex justify-center gap-6 text-lg font-semibold">
        <Link href="/" className="hover:underline">Home</Link>
        <Link href="/pay" className="hover:underline">Payment</Link>
      </nav>

      {/* Heading */}
      <h1
        ref={headingRef}
        className="text-3xl md:text-5xl font-bold text-center mb-6"
      >
        Payment Options
      </h1>

      {/* Stripe Options */}
      <div className="text-md md:text-lg text-center max-w-xl space-y-6">
        <p>You can book or support a session using the secure Stripe checkout below:</p>

        {/* Stripe Option 1 */}
        <div
          ref={stripeBox1}
          className="bg-yellow-500 bg-opacity-30 p-6 rounded-xl shadow-lg space-y-4"
        >
          <p className="font-semibold text-lg">
            💫 Custom made meditation audio + integration task – €60
          </p>
          <a
            href="https://buy.stripe.com/aFaaEW2We74E2tUgF5fMA0m"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-semibold px-6 py-3 rounded-full shadow-md transition"
          >
            Pay with Stripe
          </a>
        </div>

        {/* Stripe Option 2 */}
        <div
          ref={stripeBox2}
          className="bg-indigo-500 bg-opacity-30 p-6 rounded-xl shadow-lg space-y-4"
        >
          <p className="font-semibold text-lg">
            🌌 Deep shadow work healing – €100
          </p>
          <a
            href="https://buy.stripe.com/eVq28q2We9cMfgGewXfMA0n"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-indigo-400 hover:bg-indigo-300 text-gray-900 font-semibold px-6 py-3 rounded-full shadow-md transition"
          >
            Pay with Stripe
          </a>
        </div>
      </div>
    </main>
  );
}



