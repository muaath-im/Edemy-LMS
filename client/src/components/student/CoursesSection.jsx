/*
import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import CourseCard from './CourseCard'

const CoursesSection = () => {

  const {allCourses} = useContext(AppContext)

  return (
    <div className='py-16 md:px-40 px-8'>
      <h2 className='text-3xl font-medium text-gray-800'>Learn from the best</h2>
      <p className='text-sm md:text-base text-gray-500 mt-3'>Discover our top-rated courses across various categories. From coding and design to<br/>business and wellness, our courses are crafted to deliver results.</p>

      <div className='grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] px-4 md:px-0 md:my-16 my-10 gap-4'>
        {allCourses.slice(0,4).map((course, index)=> <CourseCard key={index} course={course}/>)}
      </div>

      <Link to={'/course-list'} onClick={()=> scrollTo(0,0)} className='text-gray-500 border border-gray-500/30 px-10 py-3 rounded'>Show all courses</Link>
    </div>
  )
}

export default CoursesSection
*/

import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import CourseCard from './CourseCard'

const CoursesSection = () => {

  const { allCourses } = useContext(AppContext)

  // Get categories for filtering (if available in course data)
  const categories = ["All", "Development", "Design", "Business", "Marketing", "Data Science"]

  return (
    <div className='py-16 px-4 md:px-8 lg:px-20 xl:px-40 bg-gradient-to-b from-gray-50 to-white'>
      <div className='max-w-7xl mx-auto'>

        {/* Section Header */}
        <div className='text-center mb-12'>
          <div className='inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 mb-4'>
            <span className='w-2 h-2 bg-blue-500 rounded-full mr-2'></span>
            <span className='text-blue-700 font-medium text-sm'>Top Rated Courses</span>
          </div>

          <h2 className='text-4xl md:text-5xl font-bold text-gray-900 mb-4'>
            Learn from the <span className='bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent'>Best Instructors</span>
          </h2>

          <p className='text-lg text-gray-600 max-w-3xl mx-auto'>
            Discover our top-rated courses across various categories. From coding and design to business and wellness,
            our courses are crafted to deliver measurable results and practical skills.
          </p>
        </div>

        {/* Category Filters */}
        <div className='flex flex-wrap justify-center gap-3 mb-10 px-4'>
          {categories.map((category, index) => (
            <button
              key={index}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 ${index === 0
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-300 hover:text-blue-700 hover:shadow-sm'}`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 mb-12 px-2'>
          {allCourses.slice(0, 4).map((course, index) => (
            <CourseCard key={index} course={course} />
          ))}
        </div>

        {/* Stats Section */}
        <div className='bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 mb-12 border border-blue-100'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div className='text-center'>
              <div className='text-4xl font-bold text-gray-900 mb-2'>4.9<span className='text-2xl text-blue-600'>/5</span></div>
              <p className='text-gray-600'>Average Course Rating</p>
            </div>
            <div className='text-center'>
              <div className='text-4xl font-bold text-gray-900 mb-2'>50K+</div>
              <p className='text-gray-600'>Active Learners</p>
            </div>
            <div className='text-center'>
              <div className='text-4xl font-bold text-gray-900 mb-2'>98%</div>
              <p className='text-gray-600'>Completion Rate</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className='text-center'>
          <Link
            to={'/course-list'}
            onClick={() => scrollTo(0, 0)}
            className='group inline-flex items-center px-8 py-4 text-lg font-semibold rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5'
          >
            Explore All Courses
            <svg
              className='w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform duration-300'
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>

          <p className='text-gray-500 text-sm mt-6'>
            Join <span className='font-medium text-gray-700'>15,000+</span> professionals who upgraded their skills with our courses
          </p>
        </div>
      </div>
    </div>
  )
}

export default CoursesSection