/*
import React, { useContext } from 'react'
import { assets } from '../../assets/assets'
import { AppContext } from '../../context/AppContext'
import { Link } from 'react-router-dom'

const CourseCard = ({course}) => {

  const {currency, calculateRating} = useContext(AppContext)

  return (
    <Link to={'/course/' + course._id} onClick={()=> scrollTo(0, 0)}
    className='border border-gray-500/30 pb-6 overflow-hidden rounded-lg'>

      <img className='w-full' src={course.courseThumbnail} alt="" />
      <div className='p-3 text-left'>
        <h3 className='text-base font-semibold'>{course.courseTitle}</h3>
        <p className='text-gray-500'>DevMuaath</p>

        <div className='flex items-center space-x-2'>
          <p>{calculateRating(course)}</p>
          <div className='flex'>
            {[...Array(5)].map((_, i)=>(<img key={i} src={i < Math.floor(calculateRating(course)) ? assets.star : assets.star_blank} alt=''
            className='w-3.5 h-3.5' 
            />))}
          </div>
          <p className='text-gray-500'>{course.courseRatings.length}</p>
        </div>
        <p className='text-base font-semibold text-gray-800'>{currency}{(course.coursePrice - course.discount * course.coursePrice / 100).toFixed(2)}</p>
      </div>
    </Link>
  )
}

export default CourseCard
*/

import React, { useContext } from 'react'
import { assets } from '../../assets/assets'
import { AppContext } from '../../context/AppContext'
import { Link } from 'react-router-dom'

const CourseCard = ({ course }) => {

  const { currency, calculateRating } = useContext(AppContext)

  // Calculate discounted price
  const discountedPrice = course.coursePrice - (course.discount * course.coursePrice / 100)

  // Determine if course has a discount
  const hasDiscount = course.discount > 0

  return (
    <Link to={'/course/' + course._id} onClick={() => scrollTo(0, 0)}
      className='group bg-white rounded-xl shadow-sm hover:shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col h-full'>

      {/* Course Thumbnail Container */}
      <div className='relative overflow-hidden'>
        <img
          className='w-full object-cover group-hover:scale-105 transition-transform duration-500'
          src={course.courseThumbnail}
          alt={course.courseTitle}
        />

        {/* Discount Badge */}
        {hasDiscount && (
          <div className='absolute top-3 left-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md'>
            {course.discount}% OFF
          </div>
        )}

        {/* Category Badge */}
        <div className='absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-medium px-2.5 py-1 rounded-full'>
          {course.category || "Development"}
        </div>
      </div>

      {/* Course Details */}
      <div className='p-5 flex-1 flex flex-col'>
        <div className='mb-3'>
          <h3 className='text-lg font-bold text-gray-900 group-hover:text-blue-700 transition-colors line-clamp-2'>{course.courseTitle}</h3>
          <p className='text-gray-600 text-sm mt-1'>By <span className='font-medium'>{course.instructor || "DevMuaath"}</span></p>
        </div>

        {/* Rating Section */}
        <div className='flex items-center space-x-2 mb-4'>
          <div className='flex items-center bg-blue-50 px-2 py-1 rounded-lg'>
            <span className='text-blue-700 font-bold mr-1'>{calculateRating(course)}</span>
            <div className='flex'>
              {[...Array(5)].map((_, i) => (
                <img
                  key={i}
                  src={i < Math.floor(calculateRating(course)) ? assets.star : assets.star_blank}
                  alt=''
                  className='w-4 h-4'
                />
              ))}
            </div>
            <span className='text-gray-600 text-sm ml-2'>({course.courseRatings.length})</span>
          </div>
        </div>

        {/* Price Section */}
        <div className='mt-auto pt-4 border-t border-gray-100'>
          <div className='flex items-center justify-between'>
            <div className='flex items-baseline'>
              <span className='text-2xl font-bold text-gray-900'>{currency}{discountedPrice.toFixed(2)}</span>

              {hasDiscount && (
                <span className='text-gray-500 text-sm line-through ml-2'>{currency}{course.coursePrice.toFixed(2)}</span>
              )}
            </div>

            {/* Enroll Button */}
            <div className='hidden group-hover:block transition-opacity'>
              <button className='bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md'>
                View Course
              </button>
            </div>

            {/* Icon for non-hover state */}
            <div className='group-hover:hidden'>
              <svg className='w-6 h-6 text-gray-400' fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </div>

          {/* Course Duration/Level */}
          <div className='flex items-center mt-3 text-gray-600 text-sm'>
            <div className='flex items-center mr-4'>
              <svg className='w-4 h-4 mr-1' fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{course.duration || "8h 30m"}</span>
            </div>

            <div className='flex items-center'>
              <svg className='w-4 h-4 mr-1' fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span>{course.level || "Intermediate"}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default CourseCard