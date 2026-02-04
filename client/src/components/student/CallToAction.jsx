/*
import React from 'react'
import { assets } from '../../assets/assets'

const CallToAction = () => {
  return (
    <div className='flex flex-col items-center gap-4 pt-10 pb-24 px-8 md:px-0'>
        <h1 className='text-xl md:text-4xl text-gray-800 font-semibold'>Learn anything, anytime, anywhere</h1>
        <p className='text-gray-500 sm:text-sm'>"Join today to access interactive courses, track progress effortlessly, and achieve academic excellence with confidence."</p>
        <div className='flex items-center font-medium gap-6 mt-4'>
          <button className='px-10 py-3 rounded-md text-white bg-blue-600'>Get started</button>
          <button className='flex items-center gap-2'>Learn more <img src={assets.arrow_icon} alt="arrow_icon" /></button>
        </div>
    </div>
  )
}

export default CallToAction
*/


import React from 'react'
import { assets } from '../../assets/assets'

const CallToAction = () => {
  return (
    <div className='relative flex flex-col items-center gap-6 pt-16 pb-32 px-8 md:px-0 overflow-hidden'>
      {/* Background decorative elements */}
      <div className='absolute inset-0 overflow-hidden -z-10'>
        <div className='absolute top-10 left-1/4 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob'></div>
        <div className='absolute top-20 right-1/4 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000'></div>
        <div className='absolute bottom-32 left-1/3 w-72 h-72 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000'></div>
      </div>

      {/* Floating icons */}
      <div className='absolute top-5 left-10 opacity-10'>
        <div className='w-8 h-8 rounded-full bg-blue-500'></div>
      </div>
      <div className='absolute bottom-20 right-10 opacity-10'>
        <div className='w-6 h-6 rounded-full bg-purple-500'></div>
      </div>

      <div className='text-center max-w-4xl'>
        {/* Badge */}
        <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-6'>
          <span className='w-2 h-2 rounded-full bg-blue-500 animate-pulse'></span>
          <span className='text-sm font-medium text-blue-700'>Join 10,000+ Successful Learners</span>
        </div>

        {/* Main heading with gradient */}
        <h1 className='text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight'>
          Learn anything,
          <span className='block'>
            <span className='bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>
              anytime, anywhere
            </span>
          </span>
        </h1>

        {/* Description */}
        <p className='text-gray-600 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed'>
          "Join today to access interactive courses, track progress effortlessly, and achieve academic excellence with confidence."
        </p>

        {/* CTA Buttons */}
        <div className='flex flex-col sm:flex-row items-center justify-center gap-6 mt-8'>
          <button className='group relative px-10 py-4 rounded-xl text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/30 font-semibold text-lg'>
            <span className='relative z-10'>Get started free</span>
            <div className='absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-800 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
            <div className='absolute -inset-1 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl blur opacity-30 group-hover:opacity-70 transition-opacity duration-300'></div>
          </button>

          <button className='group flex items-center gap-3 px-8 py-4 rounded-xl border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-300 transform hover:-translate-y-1 font-medium text-gray-700 hover:text-blue-700'>
            <span>Watch demo</span>
            <div className='relative w-6 h-6'>
              <div className='absolute inset-0 bg-blue-100 rounded-full transform scale-0 group-hover:scale-100 transition-transform duration-300'></div>
              <img
                src={assets.arrow_icon}
                alt="arrow_icon"
                className='relative w-6 h-6 group-hover:translate-x-1 transition-transform duration-300'
              />
            </div>
          </button>
        </div>

        {/* Trust indicators */}
        <div className='mt-16 pt-8 border-t border-gray-100'>
          <p className='text-gray-500 text-sm mb-6'>Trusted by learners from</p>
          <div className='flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-60'>
            {['Stanford', 'MIT', 'Harvard', 'Google', 'Microsoft'].map((brand) => (
              <div key={brand} className='text-gray-400 font-semibold hover:text-gray-600 transition-colors duration-300'>
                {brand}
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className='flex flex-wrap justify-center gap-8 mt-12'>
          <div className='text-center'>
            <div className='text-3xl font-bold text-gray-900'>500+</div>
            <div className='text-gray-500 text-sm'>Expert Courses</div>
          </div>
          <div className='text-center'>
            <div className='text-3xl font-bold text-gray-900'>24/7</div>
            <div className='text-gray-500 text-sm'>Learning Support</div>
          </div>
          <div className='text-center'>
            <div className='text-3xl font-bold text-gray-900'>98%</div>
            <div className='text-gray-500 text-sm'>Satisfaction Rate</div>
          </div>
        </div>
      </div>

      {/* Add custom animation keyframes */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  )
}

export default CallToAction


