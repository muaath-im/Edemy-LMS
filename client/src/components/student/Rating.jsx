/*
import React, { useEffect, useState } from 'react'

const Rating = ({initialRating, onRate}) => {

  const [rating, setRating] = useState(initialRating || 0)

  const handleRating = (value) =>{
    setRating(value);
    if(onRate) onRate(value)
  }

  useEffect(()=>{
    if(initialRating){
      setRating(initialRating)
    }
  }, [initialRating]);

  return (
    <div>
      {Array.from({length: 5}, (_, index)=>{
        const starValue = index + 1;
        return (
          <span key={index} className={`text-xl sm:text-2xl cursor-pointer transition-colors
            ${starValue <= rating ? 'text-yellow-500' : 'text-gray-400'}
          `} onClick={()=> handleRating(starValue)}>
            &#9733;
          </span>
        )
      })}
    </div>
  )
}

export default Rating
*/

import React, { useEffect, useState } from 'react'

const Rating = ({ initialRating, onRate }) => {
  const [rating, setRating] = useState(initialRating || 0)
  const [hoverRating, setHoverRating] = useState(0)

  const handleRating = (value) => {
    setRating(value)
    if (onRate) onRate(value)
  }

  useEffect(() => {
    if (initialRating) {
      setRating(initialRating)
    }
  }, [initialRating])

  return (
    <div className="flex flex-col items-center p-4 bg-white rounded-2xl shadow-lg border border-gray-100">
      {/* Rating Header */}
      <div className="mb-3 text-center">
        <h3 className="text-lg font-semibold text-gray-800">Rate this content</h3>
        <p className="text-sm text-gray-500 mt-1">Click stars to rate</p>
      </div>

      {/* Stars Rating */}
      <div className="flex items-center space-x-1 mb-3">
        {Array.from({ length: 5 }, (_, index) => {
          const starValue = index + 1
          const isFilled = starValue <= (hoverRating || rating)

          return (
            <button
              key={index}
              className={`
                relative p-1 transition-all duration-200 transform hover:scale-110 active:scale-95
                ${isFilled ? 'text-yellow-500' : 'text-gray-300'}
              `}
              onClick={() => handleRating(starValue)}
              onMouseEnter={() => setHoverRating(starValue)}
              onMouseLeave={() => setHoverRating(0)}
              aria-label={`Rate ${starValue} out of 5`}
            >
              {/* Star icon with multiple layers for depth */}
              <span className="absolute inset-0 text-gray-400 opacity-30">&#9733;</span>
              <span className="relative">
                &#9733;
              </span>

              {/* Glow effect for filled stars */}
              {isFilled && (
                <span className="absolute inset-0 text-yellow-300 opacity-70 animate-pulse">&#9733;</span>
              )}
            </button>
          )
        })}
      </div>

      {/* Rating Value Display */}
      <div className="flex items-center justify-center space-x-2 mb-2">
        <div className="px-3 py-1 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-full">
          <span className="text-2xl font-bold text-gray-800">
            {rating.toFixed(1)}
          </span>
          <span className="text-sm text-gray-500 ml-1">/ 5.0</span>
        </div>

        {/* Rating status indicator */}
        <div className={`h-2 w-2 rounded-full ${rating >= 4 ? 'bg-green-500' :
            rating >= 3 ? 'bg-yellow-500' :
              'bg-red-500'
          }`}></div>
      </div>

      {/* Rating Labels */}
      <div className="flex justify-between w-full max-w-xs mt-1 px-2">
        <span className="text-xs text-gray-500">Poor</span>
        <span className="text-xs text-gray-500">Excellent</span>
      </div>

      {/* Selected Rating Feedback */}
      {rating > 0 && (
        <div className="mt-3 p-2 bg-blue-50 rounded-lg animate-fadeIn">
          <p className="text-sm text-blue-800 font-medium">
            You rated this {rating} star{rating > 1 ? 's' : ''} - {
              rating === 5 ? 'Excellent! ⭐' :
                rating === 4 ? 'Very Good!' :
                  rating === 3 ? 'Good' :
                    rating === 2 ? 'Fair' :
                      'Poor'
            }
          </p>
        </div>
      )}

      {/* Reset Button */}
      {rating > 0 && (
        <button
          className="mt-4 px-4 py-2 text-sm text-gray-600 hover:text-gray-800 
                   bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-200"
          onClick={() => handleRating(0)}
        >
          Clear Rating
        </button>
      )}
    </div>
  )
}

export default Rating