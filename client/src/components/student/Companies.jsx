/*
import React from 'react'
import { assets } from '../../assets/assets'

const Companies = () => {
  return (
    <div className='pt-16'>
      <p className='text-base text-gray-500'>Trusted by learners from</p>
      <div className='flex flex-wrap items-center justify-center gap-6 md:gap-16 md:mt-10 mt-5'>
        <img src={assets.microsoft_logo} alt="Microsoft" className='w-20 md:w-28'/>
        <img src={assets.walmart_logo} alt="Walmart" className='w-20 md:w-28' />
        <img src={assets.accenture_logo} alt="Accenture" className='w-20 md:w-28' />
        <img src={assets.adobe_logo} alt="Adobe" className='w-20 md:w-28' />
        <img src={assets.paypal_logo} alt="Paypal" className='w-20 md:w-28' />
      </div>
    </div>
  )
}

export default Companies
*/

import React, { useEffect, useRef } from 'react';
import { assets } from '../../assets/assets';

const Companies = () => {
  const observerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeInUp');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const currentRef = observerRef.current;
    if (currentRef) {
      const logos = currentRef.querySelectorAll('.company-logo');
      logos.forEach((logo) => observer.observe(logo));
    }

    return () => {
      if (currentRef) {
        const logos = currentRef.querySelectorAll('.company-logo');
        logos.forEach((logo) => observer.unobserve(logo));
      }
    };
  }, []);

  const companies = [
    { name: 'Microsoft', logo: assets.microsoft_logo, color: 'hover:shadow-[#00A4EF]/20' },
    { name: 'Walmart', logo: assets.walmart_logo, color: 'hover:shadow-[#0071CE]/20' },
    { name: 'Accenture', logo: assets.accenture_logo, color: 'hover:shadow-[#A100FF]/20' },
    { name: 'Adobe', logo: assets.adobe_logo, color: 'hover:shadow-[#FF0000]/20' },
    { name: 'Paypal', logo: assets.paypal_logo, color: 'hover:shadow-[#003087]/20' },
  ];

  return (
    <div className="pt-16 pb-20 px-4 bg-gradient-to-b from-white to-gray-50/30">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-base md:text-lg text-gray-500 mb-3 animate-fadeIn">
            Trusted by learners from leading companies worldwide
          </p>
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent animate-fadeIn animation-delay-200">
            Industry-Recognized Learning
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4 rounded-full animate-scaleX"></div>
        </div>

        {/* Logos Grid */}
        <div
          ref={observerRef}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16"
        >
          {companies.map((company, index) => (
            <div
              key={company.name}
              className="company-logo opacity-0 transform translate-y-4"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`
                relative
                w-24 h-24 md:w-32 md:h-32
                rounded-2xl
                bg-white
                border border-gray-200
                shadow-lg shadow-gray-200/50
                transition-all duration-500 ease-out
                hover:scale-110 hover:shadow-xl ${company.color}
                hover:-translate-y-2
                group
                overflow-hidden
                flex items-center justify-center
                before:absolute before:inset-0 before:bg-gradient-to-br before:from-white before:to-gray-50 before:opacity-0 before:transition-opacity before:duration-300
                hover:before:opacity-100
              `}>
                {/* Background Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-gray-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Logo Container */}
                <div className="relative z-10 p-4 transform transition-transform duration-500 group-hover:scale-105">
                  <img
                    src={company.logo}
                    alt={company.name}
                    className="w-full h-auto object-contain filter-none"
                    loading="lazy"
                  />
                </div>

                {/* Hover Border Effect */}
                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-gray-300/30 transition-all duration-500"></div>
              </div>

              {/* Company Name Tooltip */}
              <div className="text-center mt-3">
                <span className="
                  text-sm font-medium text-gray-600
                  opacity-0 transform translate-y-2
                  transition-all duration-500 delay-100
                  group-hover:opacity-100 group-hover:translate-y-0
                  inline-block
                ">
                  {company.name}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto animate-fadeInUp animation-delay-800">
          <div className="text-center p-4 rounded-xl bg-gradient-to-b from-white to-gray-50/50 border border-gray-100 shadow-sm">
            <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">50K+</div>
            <div className="text-sm text-gray-500 mt-1">Active Learners</div>
          </div>
          <div className="text-center p-4 rounded-xl bg-gradient-to-b from-white to-gray-50/50 border border-gray-100 shadow-sm">
            <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">94%</div>
            <div className="text-sm text-gray-500 mt-1">Satisfaction Rate</div>
          </div>
          <div className="text-center p-4 rounded-xl bg-gradient-to-b from-white to-gray-50/50 border border-gray-100 shadow-sm">
            <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">500+</div>
            <div className="text-sm text-gray-500 mt-1">Partner Companies</div>
          </div>
          <div className="text-center p-4 rounded-xl bg-gradient-to-b from-white to-gray-50/50 border border-gray-100 shadow-sm">
            <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">24/7</div>
            <div className="text-sm text-gray-500 mt-1">Learning Support</div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 animate-fadeIn animation-delay-1000">
          <button className="
            px-8 py-3
            bg-gradient-to-r from-blue-600 to-purple-600
            text-white font-medium
            rounded-full
            shadow-lg shadow-blue-500/25
            hover:shadow-xl hover:shadow-purple-500/30
            hover:scale-105
            active:scale-95
            transition-all duration-300
            transform
          ">
            Start Learning Today
          </button>
          <p className="text-gray-500 text-sm mt-4">
            Join professionals from these industry leaders
          </p>
        </div>
      </div>

      {/* Add these styles for animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleX {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }
        .animate-scaleX {
          animation: scaleX 0.8s ease-out forwards;
          transform-origin: center;
        }
        .animation-delay-200 { animation-delay: 200ms; }
        .animation-delay-800 { animation-delay: 800ms; }
        .animation-delay-1000 { animation-delay: 1000ms; }
        .company-logo {
          animation-fill-mode: both;
        }
      `}</style>
    </div>
  );
};

export default Companies;