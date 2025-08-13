"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { FaInstagram, FaYoutube, FaLinkedin, FaTiktok } from "react-icons/fa6";

export default function HomePage() {
  const textRefs = useRef([]);
  const headingRef = useRef(null);
  const imageRef = useRef(null);
  const contactRef = useRef(null);
  const [showButtons, setShowButtons] = useState(false);

  useEffect(() => {
    gsap.from(imageRef.current, {
      opacity: 0,
      scale: 0.8,
      duration: 1,
      ease: "power3.out",
    });

    gsap.from(headingRef.current, {
      opacity: 0,
      y: -20,
      duration: 1,
      delay: 0.2,
      ease: "power2.out",
    });

    textRefs.current.forEach((el, i) => {
      gsap.from(el, {
        opacity: 0,
        y: 30,
        duration: 1,
        delay: 0.3 + i * 0.15,
        ease: "power2.out",
      });
    });

    gsap.from(contactRef.current, {
      opacity: 0,
      y: 30,
      duration: 1,
      delay: 1,
      ease: "power2.out",
    });
  }, []);

  const buttons = [
    {
      label: "Instagram",
      href: "https://www.instagram.com/gininnerwork/",
      className: "bg-pink-500 text-white hover:bg-pink-600",
      icon: <FaInstagram className="w-5 h-5" />,
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/@Gin_InnerWork",
      className: "bg-red-600 text-white hover:bg-red-700",
      icon: <FaYoutube className="w-5 h-5" />,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/jinesh-gin/",
      className: "bg-blue-700 text-white hover:bg-blue-800",
      icon: <FaLinkedin className="w-5 h-5" />,
    },
    {
      label: "TikTok",
      href: "https://www.tiktok.com/@innerworkbygin",
      className: "bg-black text-white hover:bg-gray-800",
      icon: <FaTiktok className="w-5 h-5" />,
    },
    {
      label: "Payment",
      href: "/pay",
      className: "bg-yellow-400 text-gray-900 hover:bg-yellow-300",
      icon: <>💳</>,
    },
  ];

  return (
    <main className="min-h-screen bg-gray-900 text-white flex flex-col justify-center items-center px-4 py-12 relative">
      {/* Toggle Button - visible only on small screens */}
      <button
        className="fixed top-4 right-4 z-50 bg-gray-800 text-white px-4 py-2 rounded-full md:hidden"
        onClick={() => setShowButtons(!showButtons)}
      >
        {showButtons ? "Close" : "Menu"}
      </button>

      {/* Floating Menu Buttons */}
      <div
        className={`fixed bottom-4 right-4 z-40 flex flex-col gap-3 items-end transition-all duration-300 ${
          showButtons ? "opacity-100" : "opacity-0 pointer-events-none"
        } md:opacity-100 md:pointer-events-auto`}
      >
        {buttons.map((button, i) => (
          <a
            key={i}
            href={button.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 px-6 py-3 font-semibold rounded-full shadow-lg transition ${button.className}`}
          >
            {button.icon}
            {button.label}
          </a>
        ))}
      </div>

      {/* Image */}
      <img
        ref={imageRef}
        src="/gin.png"
        alt="It all starts within"
        className="w-48 h-48 rounded-full object-contain bg-gray-900 shadow-lg mb-6"
      />

      {/* Name */}
      <h1 ref={headingRef} className="text-4xl md:text-6xl font-bold text-center mb-6">
        Jinesh Ginendrarajah
      </h1>

      {/* Description */}
      {[
        "I’m passionated about deep trauma healing, especially shadow work — guiding people to release stored pain and unlock their full emotional and spiritual power.",
        "Using tools like Jungian psychology, somatic practices, and energetic healing, I help individuals access the unconscious layers that shape their relationships, confidence, and purpose.",
        "I’m a spiritual advisor and transformation coach with over 150 people personally guided through 1-on-1 sessions, workshops, and immersive meditations.",
        "I work independently, offering unique healing experiences both online and in person. You can also find my content and teachings across YouTube, TikTok, Instagram, and LinkedIn, where I share insights, reflections, and real-life transformations.",
        "If you’re ready to go deep, I offer a free 30-minute clarity call to explore your path and see if we’re a good match.",
      ].map((text, index) => (
        <p
          key={index}
          ref={(el) => (textRefs.current[index] = el)}
          className="text-md md:text-lg text-center max-w-2xl mb-4"
        >
          {text}
        </p>
      ))}

      {/* Contact Info */}
      <div
        ref={contactRef}
        className="bg-indigo-800 bg-opacity-30 p-4 rounded-xl text-center max-w-xl mt-4"
      >
        <h2 className="text-2xl font-semibold text-indigo-300 mb-2">Contact Me</h2>
        <p className="text-md md:text-lg mb-1">
          📞 <a href="tel:+4524242060" className="underline">+45 24 24 20 60</a>
        </p>
        <p className="text-md md:text-lg">
          📧 <a href="mailto:gininnerwork@gmail.com" className="underline">gininnerwork@gmail.com</a>
        </p>
      </div>
    </main>
  );
}





