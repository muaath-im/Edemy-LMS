/*
import React from 'react'
import {assets, dummyEducatorData} from '../../assets/assets'
import {UserButton, useUser} from '@clerk/clerk-react'
import {Link} from 'react-router-dom'

const Navbar = () => {

  const educatorData = dummyEducatorData
  const {user} = useUser()

  return (
    <div className='flex items-center justify-between px-4 md:px-8 border-b border-gray-500 py-3'>
      <Link to='/'>
      <img src={assets.logo} alt="Logo" className='w-28 lg:w-32' />
      </Link>

      <div className='flex items-center gap-5 text-gray-500 relative'>
        <p>Hi! {user ? user.fullName : 'Developers'}</p>
        {user ? <UserButton /> : <img src={assets.profile_img} alt="profile image" className='max-w-8' /> }
      </div>
    </div>
  )
}

export default Navbar
*/


import React from 'react'
import { assets, dummyEducatorData } from '../../assets/assets'
import { UserButton, useUser } from '@clerk/clerk-react'
import { Link } from 'react-router-dom'

const Navbar = () => {

  const educatorData = dummyEducatorData
  const { user } = useUser()

  return (
    <div className='sticky top-0 z-50 w-full bg-gradient-to-r from-white to-gray-50 border-b border-gray-200 shadow-sm backdrop-blur-sm bg-white/95'>
      <div className='flex items-center justify-between px-4 md:px-8 py-4 max-w-7xl mx-auto'>

        {/* Logo Section */}
        <Link to='/' className='flex items-center space-x-3 group'>
          <img
            src={assets.logo}
            alt="Logo"
            className='w-28 lg:w-32 transition-all duration-300 group-hover:scale-105'
          />
          <div className='hidden md:block border-l border-gray-300 h-8'></div>
          <span className='hidden md:block text-sm font-medium text-gray-600'>
            Educator Dashboard
          </span>
        </Link>

        {/* User Section */}
        <div className='flex items-center gap-4 lg:gap-6'>

          {/* Welcome Text */}
          <div className='hidden md:flex flex-col items-end'>
            <p className='text-sm font-medium text-gray-700'>
              Welcome back, {user ? user.fullName?.split(' ')[0] || user.fullName : 'Developer'}
            </p>
            <p className='text-xs text-gray-500'>
              {user ? 'Educator' : 'Guest Mode'}
            </p>
          </div>

          {/* Desktop Welcome */}
          <p className='md:hidden text-sm font-medium text-gray-700'>
            Hi, {user ? user.fullName?.split(' ')[0] || user.fullName : 'Dev'}
          </p>

          {/* Separator */}
          <div className='hidden md:block w-px h-8 bg-gradient-to-b from-transparent via-gray-300 to-transparent'></div>

          {/* User Avatar */}
          <div className='flex items-center gap-3'>
            <div className='relative'>
              {user ? (
                <div className='p-1 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 ring-2 ring-white shadow-sm'>
                  <UserButton
                    appearance={{
                      elements: {
                        avatarBox: "w-10 h-10 md:w-11 md:h-11 ring-2 ring-white shadow-sm"
                      }
                    }}
                  />
                </div>
              ) : (
                <div className='relative group'>
                  <div className='absolute inset-0 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
                  <img
                    src={assets.profile_img}
                    alt="profile image"
                    className='relative w-10 h-10 md:w-11 md:h-11 rounded-full border-2 border-white shadow-sm object-cover transition-transform duration-300 group-hover:scale-105'
                  />
                </div>
              )}

              {/* Online Status Indicator */}
              {user && (
                <div className='absolute bottom-0 right-0 w-3 h-3 md:w-3.5 md:h-3.5 bg-green-500 rounded-full border-2 border-white shadow-sm'></div>
              )}
            </div>

            {/* Dropdown Arrow for non-logged users */}
            {!user && (
              <svg
                className='w-5 h-5 text-gray-400 hidden md:block'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 9l-7 7-7-7' />
              </svg>
            )}
          </div>

          {/* Quick Actions Menu (Only for logged-in users) */}
          {user && (
            <div className='hidden lg:flex items-center gap-2 ml-4'>
              <button className='px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-200'>
                Quick Actions
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Navbar