/*
import React, { useContext } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { assets } from '../../assets/assets'
import { useClerk, UserButton, useUser } from '@clerk/clerk-react'
import { AppContext } from '../../context/AppContext'

const Navbar = () => {

  const {navigate, isEducator} = useContext(AppContext)

  const location = useLocation()
  const isCourseListPage = location.pathname.includes('/course-list')

  const {openSignIn} = useClerk()
  const {user} = useUser()

  return (
    <div
      className={`flex items-center justify-between px-4 sm:px-10 md:px-14 lg:px-36 border-b border-gray-500 py-4 ${isCourseListPage ? 'bg-white' : 'bg-cyan-100/70'
        }`}
    >
      <img onClick={()=> navigate('/')} src={assets.logo} alt="Logo" className="w-28 lg:w-32 cursor-pointer" />

      <div className="hidden md:flex items-center gap-5 text-gray-500">
        <div className='flex items-center gap-5'>
          { user &&
            <>
            <button onClick={() => { navigate('/educator') }}>{isEducator ? 'Educator Dashboard' : 'Become Educator'}</button>
          | <Link to='/my-enrollments'>My Enrollments</Link>
            </>
          }
        </div>

        { user? <UserButton/> :
          <button onClick={()=> openSignIn()} className="bg-blue-600 text-white px-5 py-2 rounded-full">
          Create Account
        </button>}
      </div> */


      {/* for phone screens */} /*
      <div className='md:hidden flex items-center gap-2 sm:gap-5 text-gray-500'>
        <div className='flex items-center gap-1 sm:gap-2 max-sm:text-xs'>
          {user &&
            <>
              <button onClick={()=> {navigate('/educator')}}>{isEducator ? 'Educator Dashboard' : 'Become Educator'}</button>
              | <Link to='/my-enrollments'>My Enrollments</Link>
            </>
          }
        </div>
        {
          user ? <UserButton/>
            : <button onClick={()=> openSignIn()}><img src={assets.user_icon} alt="" /></button>
        }
      </div>

    </div>
  )
}

export default Navbar
*/


import React, { useContext } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { assets } from '../../assets/assets'
import { useClerk, UserButton, useUser } from '@clerk/clerk-react'
import { AppContext } from '../../context/AppContext'

const Navbar = () => {
  const { navigate, isEducator } = useContext(AppContext)
  const location = useLocation()
  const isCourseListPage = location.pathname.includes('/course-list')
  const { openSignIn } = useClerk()
  const { user } = useUser()

  return (
    <nav className={`sticky top-0 z-50 w-full transition-all duration-300 ${isCourseListPage
        ? 'bg-white shadow-md'
        : 'bg-gradient-to-r from-cyan-50 to-blue-50 shadow-lg'
      }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <div
            onClick={() => navigate('/')}
            className="flex items-center cursor-pointer group"
          >
            <img
              src={assets.logo}
              alt="Logo"
              className="w-28 lg:w-32 transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {user && (
              <div className="flex items-center space-x-4 mr-6">
                <button
                  onClick={() => navigate('/educator')}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2 ${isEducator
                    ? 'bg-gradient-to-r  from-blue-600 to-indigo-600 text-white shadow-lg'
                      : 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:shadow-lg'
                    } hover:scale-105 active:scale-95`}
                >
                  <span className="font-semibold">
                    {isEducator ? '🎓 Educator Dashboard' : '👨‍🏫 Become Educator'}
                  </span>
                </button>

                <div className="h-6 w-px bg-gray-300"></div>

                <Link
                  to="/my-enrollments"
                  className="relative px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-all duration-300 group"
                >
                  📚 My Enrollments
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </div>
            )}

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              {user ? (
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full blur opacity-0 group-hover:opacity-30 transition duration-300"></div>
                  <UserButton />
                </div>
              ) : (
                <button
                  onClick={() => openSignIn()}
                  className="relative px-6 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:from-blue-700 hover:to-cyan-600 active:scale-95 group overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <span className="text-lg">+</span>
                    Create Account
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              )}
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden flex items-center space-x-4">
            {user && (
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => navigate('/educator')}
                  className={`p-2 rounded-lg ${isEducator
                      ? 'bg-purple-100 text-purple-700'
                      : 'bg-emerald-100 text-emerald-700'
                    }`}
                >
                  {isEducator ? '🎓' : '👨‍🏫'}
                </button>

                <Link
                  to="/my-enrollments"
                  className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  📚
                </Link>
              </div>
            )}

            {user ? (
              <UserButton />
            ) : (
              <button
                onClick={() => openSignIn()}
                className="p-2.5 bg-gradient-to-r from-blue-500 to-cyan-400 text-white rounded-full shadow-md hover:shadow-lg transition-shadow"
              >
                <img src={assets.user_icon} alt="User" className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Decorative Bottom Border */}
      <div className={`h-1 w-full bg-gradient-to-r ${isCourseListPage
          ? 'from-gray-200 to-gray-300'
          : 'from-cyan-400 via-blue-400 to-indigo-400'
        }`}></div>
    </nav>
  )
}

export default Navbar
