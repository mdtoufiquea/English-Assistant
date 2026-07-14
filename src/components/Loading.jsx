import { Oval } from 'react-loader-spinner'

export default function Loading({ size = 40, color = '#4f46e5', text = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 sm:gap-6 py-8 sm:py-12">
      <Oval 
        visible={true} 
        height={size} 
        width={size} 
        color={color} 
        ariaLabel="loading" 
        secondaryColor={color}
        strokeWidth={4}
        strokeWidthSecondary={2}
      />
      {text && (
        <p className="text-xs sm:text-sm font-semibold text-gray-500 dark:text-gray-400">
          {text}
        </p>
      )}
    </div>
  )
}
