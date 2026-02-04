/*
import React from 'react'

const Loading = () => {
  return (
    <div className='min-h-screen flex items-center justify-center'>
      <div className='w-16 sm:w-20 aspect-square border-4 border-gray-300 border-t-4 border-t-blue-400 rounded-full animate-spin'></div>
    </div>
  )
}

export default Loading
*/ 

import React from 'react';

const Loading = ({ variant = 'spinner', fullScreen = true, message = 'Loading...' }) => {
  // Spinner variant
  if (variant === 'spinner') {
    return (
      <div className={`${fullScreen ? 'min-h-screen' : 'min-h-[200px]'} flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100`}>
        <div className="relative">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-gray-200"></div>
          <div className="absolute top-0 left-0 w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-blue-500 border-t-transparent animate-spin"></div>
          <div className="absolute top-0 left-0 w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-purple-500 border-r-transparent animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
        </div>
        {message && (
          <p className="mt-6 text-gray-600 font-medium animate-pulse">{message}</p>
        )}
      </div>
    );
  }

  // Pulsing dots variant
  if (variant === 'dots') {
    return (
      <div className={`${fullScreen ? 'min-h-screen' : 'min-h-[200px]'} flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100`}>
        <div className="flex space-x-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.1}s` }}
            ></div>
          ))}
        </div>
        {message && (
          <p className="mt-6 text-gray-600 font-medium">{message}</p>
        )}
      </div>
    );
  }

  // Skeleton loader variant
  if (variant === 'skeleton') {
    return (
      <div className={`${fullScreen ? 'min-h-screen' : 'min-h-[200px]'} flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-6`}>
        <div className="max-w-md w-full space-y-4">
          <div className="h-8 bg-gray-200 rounded-lg animate-pulse w-3/4 mx-auto"></div>
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded animate-pulse w-5/6"></div>
            <div className="h-4 bg-gray-200 rounded animate-pulse w-4/6"></div>
          </div>
          <div className="flex justify-center space-x-4 pt-4">
            <div className="h-10 w-24 bg-gray-200 rounded-lg animate-pulse"></div>
            <div className="h-10 w-24 bg-gray-200 rounded-lg animate-pulse"></div>
          </div>
        </div>
        {message && (
          <p className="mt-6 text-gray-600 font-medium">{message}</p>
        )}
      </div>
    );
  }

  // Modern gradient spinner (default)
  return (
    <div className={`${fullScreen ? 'min-h-screen' : 'min-h-[200px]'} flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-50`}>
      <div className="relative">
        {/* Outer ring */}
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-[6px] border-gray-100"></div>

        {/* Gradient spinning ring */}
        <div className="absolute top-0 left-0 w-20 h-20 sm:w-24 sm:h-24 rounded-full border-[6px] border-transparent border-t-blue-500 border-r-purple-500 border-b-pink-500 border-l-indigo-500 animate-spin"></div>

        {/* Inner ring with reverse animation */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-4 border-gray-100"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-4 border-transparent border-t-indigo-400 border-r-blue-400 animate-spin" style={{ animationDuration: '1.5s' }}></div>

        {/* Center dot */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
      </div>

      {message && (
        <div className="mt-8 text-center">
          <p className="text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {message}
          </p>
          <p className="text-sm text-gray-500 mt-2">Please wait while we prepare your content</p>
        </div>
      )}

      {/* Optional progress bar */}
      <div className="mt-6 w-48 sm:w-64 h-2 bg-gray-200 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-progress" style={{ animation: 'progress 2s ease-in-out infinite' }}></div>
      </div>

      {/* Add custom animation for progress bar */}
      <style jsx>{`
        @keyframes progress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

// Optional: Loading overlay component
export const LoadingOverlay = ({ message = 'Loading...' }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex flex-col items-center justify-center z-50">
      <div className="relative">
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-white/20"></div>
        <div className="absolute top-0 left-0 w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-white border-t-transparent animate-spin"></div>
      </div>
      <p className="mt-4 text-white font-medium">{message}</p>
    </div>
  );
};

// Optional: Loading with logo/branding
export const LoadingWithBrand = ({ appName = 'LearnHub of Edemy' }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="relative mb-8">
        {/* App logo/brand */}
        <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          {appName}
        </div>
      </div>

      <div className="relative">
        <div className="w-20 h-20 rounded-full border-4 border-gray-200"></div>
        <div className="absolute top-0 left-0 w-20 h-20 rounded-full border-4 border-blue-500 border-t-transparent animate-spin"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
      </div>

      <div className="mt-8 text-center space-y-2">
        <h3 className="text-xl font-semibold text-gray-800">Loading Experience</h3>
        <p className="text-gray-600 max-w-sm">Preparing your personalized learning environment</p>
      </div>

      {/* Animated dots */}
      <div className="mt-6 flex space-x-1">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"
            style={{ animationDelay: `${i * 0.2}s` }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default LoadingWithBrand;