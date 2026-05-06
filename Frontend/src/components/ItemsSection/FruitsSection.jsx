import React from 'react'

const FruitsSection = () => {
  return (
    <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-medium">Fresh Fruits</h3>
          <a className="text-blue-500 underline" href="">
            View all
          </a>
        </div>
        <div className="w-full overflow-hidden">
          <div className="flex items-center gap-5 overflow-x-auto hide-scrollbar">
            <div className="h-50 w-50 bg-(--primary-clr) rounded-lg shrink-0"></div>
            <div className="h-50 w-50 bg-(--primary-clr) rounded-lg shrink-0"></div>
            <div className="h-50 w-50 bg-(--primary-clr) rounded-lg shrink-0"></div>
            <div className="h-50 w-50 bg-(--primary-clr) rounded-lg shrink-0"></div>
            <div className="h-50 w-50 bg-(--primary-clr) rounded-lg shrink-0"></div>
            <div className="h-50 w-50 bg-(--primary-clr) rounded-lg shrink-0"></div>
            <div className="h-50 w-50 bg-(--primary-clr) rounded-lg shrink-0"></div>
            <div className="h-50 w-50 bg-(--primary-clr) rounded-lg shrink-0"></div>
          </div>
        </div>
      </div>
  )
}

export default FruitsSection