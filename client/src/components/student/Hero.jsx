/*
import React from 'react'
import { assets } from '../../assets/assets'
import SearchBar from './SearchBar'

const Hero = () => {
  return (
    <div className='flex flex-col items-center justify-center w-full md:pt-36 pt-20 px-7 md:px-0 space-y-7 text-center bg-gradient-to-b from-cyan-100/70'>

      <h1 className='md:text-5xl text-3xl relative font-bold text-gray-800 max-w-3xl mx-auto'>Empower your future with the courses designed to <span className='text-blue-600'> fit your choice.</span><img src={assets.sketch} alt="sketch" className='md:block hidden absolute -bottom-7 right-0'/></h1>
      
      <p className='md:block hidden text-gray-500 max-w-2xl mx-auto'>We bring together world-class instructors, interactive content, and a supportive community to help you achieve your personal and professional goals.</p>

      <p className='md:hidden text-gray-500 max-w-sm mx-auto'>We bring together world-class instructors, interactive content, and a supportive community to help you achieve your personal and professional goals.</p>

      <SearchBar />
    </div>
  )
}

export default Hero
*/


import React from 'react'
import { assets } from '../../assets/assets'
import SearchBar from './SearchBar'

const Hero = () => {
  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-br from-white via-blue-50 to-indigo-100/70 px-7 md:px-0">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tr from-cyan-400/10 to-blue-400/10 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl"></div>

      <div className="relative flex flex-col items-center justify-center w-full pt-24 md:pt-36 pb-16 md:pb-24 space-y-8 text-center z-10">

        {/* Tag/badge */}
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg shadow-blue-500/20 animate-pulse animate-duration-2000">
          <span className="h-2 w-2 bg-white rounded-full animate-ping"></span>
          <span>Trusted by 50,000+ learners worldwide</span>
        </div>

        {/* Main heading with enhanced styling */}
        <div className="relative">
          <h1 className="md:text-6xl text-4xl font-bold text-gray-900 max-w-4xl mx-auto leading-tight">
            Empower your future with courses
            <span className="relative">
              <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-700"> designed to fit your choice</span>
              <div className="absolute bottom-1 left-0 w-full h-4 bg-gradient-to-r from-blue-200/50 to-indigo-200/30 -z-0 rounded-lg"></div>
            </span>
            .
          </h1>
          <img
            src={assets.sketch}
            alt="sketch"
            className="md:block hidden absolute -bottom-7 right-10 w-60 h-auto transform rotate-12 opacity-90 "
          />
        </div>

        {/* Subtitle with responsive adjustments */}
        <div className="relative max-w-2xl mx-auto">
          <p className="md:text-xl text-lg text-gray-600 leading-relaxed px-4">
            We bring together world-class instructors, interactive content, and a supportive community to help you achieve your personal and professional goals.
          </p>
          <p className="md:hidden text-gray-500 max-w-sm mx-auto mt-2 text-base">
            Join thousands who have transformed their careers with our courses.
          </p>
        </div>

        {/* Stats section */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-10 pt-4">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">500+</div>
            <div className="text-gray-600 text-sm md:text-base">Expert Courses</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">24/7</div>
            <div className="text-gray-600 text-sm md:text-base">Live Support</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">98%</div>
            <div className="text-gray-600 text-sm md:text-base">Satisfaction Rate</div>
          </div>
        </div>

        {/* Search bar with enhanced container */}
        <div className="w-full max-w-2xl pt-2">
          <div className="relative">
            <SearchBar />
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-sm text-gray-500 whitespace-nowrap">
              Try: "Data Science", "Web Development", "Business Analytics"
            </div>
          </div>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-wrap gap-4 justify-center pt-8">
          <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-1">
            Explore Courses
          </button>
          <button className="px-8 py-3 bg-white text-gray-800 font-semibold rounded-xl border border-gray-300 hover:shadow-lg hover:border-blue-400 transition-all duration-300">
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
              How It Works
            </span>
          </button>
        </div>
      </div>

      {/* Floating elements for visual interest */}
      <div className="absolute top-1/4 left-10 w-6 h-6 bg-blue-400/20 rounded-full animate-bounce hidden md:block"></div>
      <div className="absolute bottom-1/3 right-1/4 w-4 h-4 bg-indigo-400/20 rounded-full animate-bounce delay-100 hidden md:block"></div>
      <div className="absolute top-1/3 right-20 w-8 h-8 bg-cyan-400/10 rounded-full animate-pulse hidden md:block"></div>
    </div>
  )
}

export default Hero
