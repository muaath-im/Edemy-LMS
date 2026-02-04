/*
import React from 'react'
import {assets} from '../../assets/assets'

const Footer = () => {
  return (
    <footer className='flex md:flex-row flex-col-reverse items-center justify-between text-left w-full px-8 border-t'>
      <div className='flex items-center gap-4'>
        <img className='hidden md:block w-20' src={assets.logo} alt="logo" />
        <div className='hidden md:block h-7 w-px bg-gray-500/60'></div>
        <p className='py-4 text-center text-xs md:text-sm text-gray-500'>
          Copyright © {new Date().getFullYear()} <span className='text-blue-400'>DevByMuaath</span>. All Rights Reserved.
        </p>
      </div>

      <div className='flex items-center gap-3 max-md:mt-4'>
        <a href="#">
          <img src={assets.facebook_icon} alt="facebook icon" />
        </a>

        <a href="#">
          <img src={assets.twitter_icon} alt="twitter icon" />
        </a>

        <a href="#">
          <img src={assets.instagram_icon} alt="instagram icon" />
        </a>
      </div>
    </footer>
  )
}

export default Footer
*/

import React from 'react'
import { assets } from '../../assets/assets'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full px-6 md:px-8 py-6 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
      <div className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto">
        {/* Left Section: Logo and Copyright */}
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
          <div className="flex items-center gap-4">
            <img
              src={assets.logo_dark} alt="Edemy Logo" className='h-7 w-auto transform transition-transform hover:scale-105'
            />
            <div className="hidden md:block h-8 w-px bg-gradient-to-b from-transparent via-gray-300 dark:via-gray-600 to-transparent"></div>
          </div>

          <div className="text-center md:text-left mt-3 md:mt-0">
            <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400">
              Copyright © {currentYear}
              <span className="font-semibold text-blue-500 dark:text-blue-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors duration-200 ml-1">
                DevByMuaath
              </span>. All Rights Reserved.
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
              Advanced Learning Management System v2.0
            </p>
          </div>
        </div>

        {/* Center Section: Quick Links */}
        <div className="hidden lg:flex items-center gap-6 my-4 md:my-0">
          <a
            href="#"
            className="text-xs md:text-sm text-gray-600 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors duration-200"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="text-xs md:text-sm text-gray-600 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors duration-200"
          >
            Terms of Service
          </a>
          <a
            href="#"
            className="text-xs md:text-sm text-gray-600 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors duration-200"
          >
            Support
          </a>
        </div>

        {/* Right Section: Social Links */}
        <div className="flex items-center gap-4 md:gap-5">
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="p-2 bg-gray-100 rounded-full hover:bg-blue-200 transition-all duration-300 hover:scale-110 group"
              aria-label="Follow us on Facebook"
            >
              <img
                src={assets.facebook_icon}
                alt="Facebook"
                className="w-5 h-5 opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </a>

            <a
              href="#"
              className="p-2 bg-gray-100 rounded-full hover:bg-sky-200 transition-all duration-300 hover:scale-110 group"
              aria-label="Follow us on Twitter"
            >
              <img
                src={assets.twitter_icon}
                alt="Twitter"
                className="w-5 h-5 opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </a>

            <a
              href="#"
              className="p-2 bg-gray-100 rounded-full hover:bg-pink-200 transition-all duration-300 hover:scale-110 group"
              aria-label="Follow us on Instagram"
            >
              <img
                src={assets.instagram_icon}
                alt="Instagram"
                className="w-5 h-5 opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </a>
          </div>

          {/* Additional action button for educators */}
          <div className="hidden md:block h-8 w-px bg-gray-200 dark:bg-gray-700"></div>

          <button
            className="hidden md:flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-xs font-medium rounded-lg transition-all duration-300 hover:shadow-md"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
            </svg>
            Back to Top
          </button>
        </div>
      </div>

      {/* Mobile quick links */}
      <div className="flex lg:hidden items-center justify-center gap-4 mt-6 pt-4 border-t border-gray-100 dark:border-gray-800">
        <a
          href="#"
          className="text-xs text-gray-500 dark:text-gray-500 hover:text-blue-500 transition-colors"
        >
          Privacy
        </a>
        <div className="h-4 w-px bg-gray-300 dark:bg-gray-700"></div>
        <a
          href="#"
          className="text-xs text-gray-500 dark:text-gray-500 hover:text-blue-500 transition-colors"
        >
          Terms
        </a>
        <div className="h-4 w-px bg-gray-300 dark:bg-gray-700"></div>
        <a
          href="#"
          className="text-xs text-gray-500 dark:text-gray-500 hover:text-blue-500 transition-colors"
        >
          Support
        </a>
      </div>

      {/* Mobile back to top button */}
      <div className="flex md:hidden justify-center mt-4">
        <button
          className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
          </svg>
          Top
        </button>
      </div>
    </footer>
  )
}

export default Footer