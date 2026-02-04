/*
import React from 'react'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <footer className='bg-gray-900 md:px-36 text-left w-full mt-10'>
      <div className='flex flex-col md:flex-row items-start px-8 md:px-0 justify-center gap-10 md:gap-32 py-10 border-b border-white/30'>
        <div className='flex flex-col md:items-start items-center w-full'>
          <img src={assets.logo_dark} alt="logo" />
          <p className='mt-6 text-center md:text-left text-sm text-white/80'>"Edemy – Empowering learners and educators with advanced tools for seamless, interactive, and future-ready education. Connect, grow, and achieve excellence with us."</p>
        </div>
        <div className='flex flex-col md:items-start items-center w-full'>
          <h2 className='font-semibold text-white mb-5'>Company</h2>
          <ul className='flex md:flex-col w-full justify-between text-sm text-white/80 md:space-y-2'>
            <li><a href="#">Home</a></li>
            <li><a href="#">About us</a></li>
            <li><a href="#">Contact us</a></li>
            <li><a href="#">Privacy policy</a></li>
          </ul>
        </div>
        <div className='hidden md:flex flex-col items-start w-full'>
          <h2 className='font-semibold text-white mb-5'>Subscribe to our newsletter</h2>
          <p className='text-sm text-white/80'>The latest news, articles, and resources, sent to your inbox weekly.</p>
          <div className='flex items-center gap-2 pt-4'>
            <input type="email" placeholder='Enter your e-mail'
            className='border border-gray-500/30 bg-gray-800 text-gray-500 placeholder-gray-500 outline-none w-64 h-9 rounded px-2 text-sm' 
            />
            <button className='bg-blue-600 w-24 h-9 text-white rounded'>Subscribe</button>
          </div>
        </div>
      </div>
      <p className='py-4 text-center text-xs md:text-sm text-white/60'>Copyright 2025 © DevByMuaath. All Right Reserved</p>
    </footer>
  )
}

export default Footer
*/


import React from 'react'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <footer className='bg-gradient-to-br from-gray-900 to-gray-950 text-left w-full mt-16 relative overflow-hidden'>
      {/* Decorative elements */}
      <div className='absolute top-0 left-0 w-40 h-40 bg-blue-500/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl'></div>
      <div className='absolute bottom-0 right-0 w-60 h-60 bg-purple-500/10 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl'></div>

      <div className='relative z-10 px-6 md:px-8 lg:px-36 py-12 md:py-16'>
        <div className='grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-white/10'>
          {/* Logo and Description */}
          <div className='md:col-span-4 lg:col-span-5 flex flex-col items-start'>
            <div className='flex items-center gap-3 mb-6'>
              <img
                src={assets.logo_dark}
                alt="Edemy Logo"
                className='h-10 w-auto transform transition-transform hover:scale-105'
              />
  
            </div>
            <p className='text-gray-300/90 leading-relaxed text-sm md:text-base'>
              "Edemy – Empowering learners and educators with advanced tools for seamless,
              interactive, and future-ready education. Connect, grow, and achieve excellence with us."
            </p>
            <div className='flex gap-4 mt-8'>
              {['twitter', 'facebook', 'linkedin', 'instagram'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className='w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center 
                           text-gray-300 hover:text-white transition-all duration-300 hover:-translate-y-1
                           border border-gray-700 hover:border-blue-500/50'
                  aria-label={`Follow us on ${social}`}
                >
                  <span className='font-semibold'>{social.charAt(0).toUpperCase()}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className='md:col-span-3 lg:col-span-2 flex flex-col items-start'>
            <h2 className='font-bold text-white text-lg mb-6 relative inline-block after:content-[""] 
                         after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-gradient-to-r after:from-blue-500 after:to-purple-500'>
              Quick Links
            </h2>
            <ul className='space-y-3'>
              {['Home', 'Courses', 'About us', 'Contact us', 'Blog'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className='text-gray-400 hover:text-white transition-all duration-300 hover:translate-x-2 flex items-center group'
                  >
                    <span className='w-1 h-1 bg-blue-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity'></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div className='md:col-span-3 lg:col-span-2 flex flex-col items-start'>
            <h2 className='font-bold text-white text-lg mb-6 relative inline-block after:content-[""] 
                         after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-gradient-to-r after:from-blue-500 after:to-purple-500'>
              Policies
            </h2>
            <ul className='space-y-3'>
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility', 'Code of Conduct'].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className='text-gray-400 hover:text-white transition-all duration-300 hover:translate-x-2 flex items-center group'
                  >
                    <span className='w-1 h-1 bg-purple-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity'></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className='md:col-span-4 lg:col-span-3 flex flex-col items-start'>
            <h2 className='font-bold text-white text-lg mb-6 relative inline-block after:content-[""] 
                         after:absolute after:bottom-0 after:left-0 after:w-12 after:h-0.5 after:bg-gradient-to-r after:from-blue-500 after:to-purple-500'>
              Stay Updated
            </h2>
            <p className='text-gray-400 mb-6 text-sm'>
              The latest news, articles, and resources, sent to your inbox weekly.
            </p>
            <div className='w-full space-y-4'>
              <div className='relative group'>
                <input
                  type="email"
                  placeholder='Enter your e-mail'
                  className='w-full h-12 px-4 rounded-lg bg-gray-800/50 border border-gray-700 
                           text-white placeholder-gray-500 outline-none transition-all duration-300
                           focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/30 focus:bg-gray-800
                           group-hover:border-blue-400/50'
                />
                <div className='absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/0 to-purple-500/0 
                              group-hover:from-blue-500/10 group-hover:to-purple-500/10 transition-all duration-500 
                              pointer-events-none'></div>
              </div>
              <button className='w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium 
                               rounded-lg transition-all duration-300 hover:from-blue-500 hover:to-purple-500 
                               hover:shadow-lg hover:shadow-blue-500/25 active:scale-95 flex items-center justify-center gap-2'>
                <span>Subscribe Now</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className='pt-8 flex flex-col md:flex-row justify-between items-center gap-6'>
          <p className='text-gray-500 text-sm md:text-base'>
            Copyright © {new Date().getFullYear()} <span className='text-blue-400'>DevByMuaath</span>. All Rights Reserved.
          </p>

          <div className='flex flex-wrap gap-6 text-sm text-gray-500'>
            <a href="#" className='hover:text-blue-400 transition-colors duration-300'>Sitemap</a>
            <a href="#" className='hover:text-blue-400 transition-colors duration-300'>FAQ</a>
            <a href="#" className='hover:text-blue-400 transition-colors duration-300'>Support</a>
            <a href="#" className='hover:text-blue-400 transition-colors duration-300'>Careers</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer