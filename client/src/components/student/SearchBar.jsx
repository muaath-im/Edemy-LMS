/*
import React, { useState } from 'react'
import { assets } from '../../assets/assets'
import { useNavigate } from 'react-router-dom'

const SearchBar = ({data}) => {

  const navigate = useNavigate()
  const [input, setInput] = useState(data ? data : '')

  const onSearchHandler = (e) =>{
    e.preventDefault()
    navigate('/course-list/' + input)
  }

  return (
    <form onSubmit={onSearchHandler} className='max-w-xl w-full md:h-14 h-12 flex items-center bg-white border border-gray-500/20 rounded'>
      <img src={assets.search_icon} alt="search_icon" className='md:w-auto w-10 px-3 '/>

      < input onChange={e => setInput(e.target.value)} value={input}
        type="text" placeholder="Search for courses" className='w-full h-full outline-none text-gray-500/80' />

      <button type='submit' className='bg-blue-600 rounded text-white md:px-10 px-7 md:py-3 py-2 mx-1'>Search</button>
    </form>
  )
}

export default SearchBar
*/

import React, { useState } from 'react'
import { assets } from '../../assets/assets'
import { useNavigate } from 'react-router-dom'

const SearchBar = ({ data }) => {

  const navigate = useNavigate()
  const [input, setInput] = useState(data ? data : '')
  const [isFocused, setIsFocused] = useState(false)

  const onSearchHandler = (e) => {
    e.preventDefault()
    navigate('/course-list/' + input)
  }

  return (
    <form
      onSubmit={onSearchHandler}
      className={`max-w-2xl w-full transition-all duration-300 ${isFocused ? 'scale-[1.02]' : ''}`}
    >
      <div className={`relative flex items-center bg-white rounded-xl shadow-lg transition-all duration-300 ${isFocused ? 'shadow-blue-500/20 ring-2 ring-blue-500/30' : 'shadow-gray-200 hover:shadow-gray-300'}`}>
        {/* Search Icon */}
        <div className="absolute left-4 z-10">
          <img
            src={assets.search_icon}
            alt="search_icon"
            className={`w-5 h-5 transition-colors duration-300 ${isFocused ? 'text-blue-500' : 'text-gray-400'}`}
          />
        </div>

        {/* Input Field */}
        <input
          onChange={e => setInput(e.target.value)}
          value={input}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          type="text"
          placeholder="What do you want to learn today?"
          className="w-full h-16 pl-12 pr-36 text-gray-700 placeholder-gray-400 bg-transparent outline-none text-lg rounded-xl"
        />

        {/* Search Button */}
        <button
          type='submit'
          className="absolute right-2 h-12 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-lg transition-all duration-300 hover:from-blue-700 hover:to-indigo-700 active:scale-95 shadow-md hover:shadow-lg"
        >
          <span className="flex items-center gap-2">
            Search
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
        </button>

        {/* Micro Interaction Indicator */}
        <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 transform origin-left transition-transform duration-300 ${isFocused ? 'scale-x-100' : 'scale-x-0'}`} />
      </div>

      {/* Quick Suggestions (Optional) */}
      {input && (
        <div className="mt-2 text-sm text-gray-500 flex items-center gap-4 px-4">
          <span className="font-medium">Quick search:</span>
          <button
            type="button"
            onClick={() => setInput('Web Development')}
            className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
          >
            Web Development
          </button>
          <button
            type="button"
            onClick={() => setInput('Data Science')}
            className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
          >
            Data Science
          </button>
          <button
            type="button"
            onClick={() => setInput('UI/UX Design')}
            className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
          >
            UI/UX Design
          </button>
        </div>
      )}
    </form>
  )
}

export default SearchBar