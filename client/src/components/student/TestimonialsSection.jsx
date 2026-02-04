/*
import React from 'react'
import { assets, dummyTestimonial } from '../../assets/assets'

const TestimonialsSection = () => {
  return (
    <div className='pb-14 px-8 md:px-0'>
      <h2 className='text-3xl font-medium text-gray-800'>Testimonials</h2>
      <p className='md:text-base text-gray-500 mt-3'>Hear from our learners as they share their journeys of transformation, success, and how our <br/> platform has made a difference in their lives.</p>

      <div className='grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-8 mt-14'>
        {dummyTestimonial.map((testimonial, index)=>(
          <div key={index} className='text-sm text-left border border-gray-500/30 pb-6 rounded-lg bg-white shadow-[0px_4px_15px_0px] shadow-black/5  overflow-hidden'>
            <div className='flex items-center gap-4 px-5 py-4 bg-gray-500/10'>
              <img className='h-12 w-12 rounded-full' src={testimonial.image} alt={testimonial.name} />
              <div>
                <h1 className='text-lg font-medium text-gray-800'>{testimonial.name}</h1>
                <p className='text-gray-800/80'>{testimonial.role}</p>
              </div>
              
            </div>
            <div className='p-5 pb-7'>
              <div className='flex gap-0.5'>
                {[...Array(5)].map((_, i) => (
                  <img className='h-5' key={i} src={i < Math.floor(testimonial.rating) ? assets.star : assets.star_blank} alt="star" />
                ))}
              </div>
              <p className='text-gray-500 mt-5'>{testimonial.feedback}</p>
            </div>
            <a href="#" className='text-blue-500 underline px-5'>Read more</a>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TestimonialsSection
*/


import React from 'react'
import { assets, dummyTestimonial } from '../../assets/assets'

const TestimonialsSection = () => {
  return (
    <div className='pb-20 px-4 md:px-8 lg:px-16 bg-gradient-to-b from-gray-50 to-white'>
      {/* Section Header */}
      <div className='max-w-7xl mx-auto text-center mb-16'>
        <div className='inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-blue-50 border border-blue-100'>
          <span className='text-blue-600 font-medium'>Student Voices</span>
        </div>
        <h2 className='text-4xl md:text-5xl font-bold text-gray-900 mb-6'>
          Stories of <span className='text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600'>Transformation</span>
        </h2>
        <p className='text-lg md:text-xl text-gray-600 max-w-3xl mx-auto'>
          Join thousands of learners who have transformed their careers and lives through our platform
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className='max-w-7xl mx-auto'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {dummyTestimonial.map((testimonial, index) => (
            <div
              key={index}
              className='group relative bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-2xl hover:shadow-blue-100/50 hover:border-blue-200 transition-all duration-300 hover:-translate-y-2'
            >
              {/* Decorative Element */}
              <div className='absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-300' />

              {/* Quote Icon */}
              <div className='mb-6'>
                <div className='w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center'>
                  <svg className='w-6 h-6 text-white' fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                </div>
              </div>

              {/* Rating */}
              <div className='flex gap-1 mb-6'>
                {[...Array(5)].map((_, i) => (
                  <img
                    className='h-6 w-6 transition-transform duration-300 group-hover:scale-110'
                    key={i}
                    src={i < Math.floor(testimonial.rating) ? assets.star : assets.star_blank}
                    alt="star"
                  />
                ))}
                <span className='ml-2 text-sm font-semibold text-gray-700'>
                  {testimonial.rating.toFixed(1)}
                </span>
              </div>

              {/* Feedback */}
              <p className='text-gray-600 mb-8 text-lg leading-relaxed line-clamp-4 group-hover:line-clamp-none transition-all duration-300'>
                "{testimonial.feedback}"
              </p>

              {/* Read More Link */}
              <div className='mb-8'>
                <a
                  href="#"
                  className='inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-300 group/link'
                >
                  Read full story
                  <svg
                    className='w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1'
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>

              {/* User Info */}
              <div className='flex items-center gap-4 pt-8 border-t border-gray-100'>
                <div className='relative'>
                  <img
                    className='h-14 w-14 rounded-full ring-4 ring-white shadow-lg transition-transform duration-300 group-hover:scale-110'
                    src={testimonial.image}
                    alt={testimonial.name}
                  />
                  <div className='absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-br from-green-400 to-blue-500 rounded-full border-2 border-white' />
                </div>
                <div>
                  <h3 className='text-lg font-bold text-gray-900'>{testimonial.name}</h3>
                  <p className='text-gray-600'>{testimonial.role}</p>
                  <div className='flex items-center gap-2 mt-1'>
                    <span className='text-sm text-gray-500'>Verified Learner</span>
                    <svg className='w-4 h-4 text-green-500' fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className='mt-16 grid grid-cols-2 md:grid-cols-4 gap-8'>
          <div className='text-center p-6 bg-white rounded-xl border border-gray-200 shadow-sm'>
            <div className='text-3xl md:text-4xl font-bold text-gray-900 mb-2'>4.9/5</div>
            <div className='text-gray-600'>Average Rating</div>
          </div>
          <div className='text-center p-6 bg-white rounded-xl border border-gray-200 shadow-sm'>
            <div className='text-3xl md:text-4xl font-bold text-gray-900 mb-2'>10K+</div>
            <div className='text-gray-600'>Happy Learners</div>
          </div>
          <div className='text-center p-6 bg-white rounded-xl border border-gray-200 shadow-sm'>
            <div className='text-3xl md:text-4xl font-bold text-gray-900 mb-2'>95%</div>
            <div className='text-gray-600'>Career Impact</div>
          </div>
          <div className='text-center p-6 bg-white rounded-xl border border-gray-200 shadow-sm'>
            <div className='text-3xl md:text-4xl font-bold text-gray-900 mb-2'>500+</div>
            <div className='text-gray-600'>Success Stories</div>
          </div>
        </div>

        {/* CTA Button */}
        <div className='mt-16 text-center'>
          <button className='px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:shadow-xl hover:shadow-blue-200 transition-all duration-300 hover:scale-105'>
            View All Testimonials
          </button>
        </div>
      </div>
    </div>
  )
}

export default TestimonialsSection