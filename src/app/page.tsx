import React from 'react'

const page = () => {
  return (
    <div> <div> <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 gap-8 p-6">
      
      {/* Top Image */}
      <img src="/AI DEV.jpg" alt="Top Image" width={150} height={150} className="rounded-full object-cover"/>

      {/* Center Text */}
      <h1 className="text-3xl font-bold text-purple-700 text-center">
        Welcome to My Project
      </h1>
      <h2 className="text-purple-500 font-normal">
      
        This project showcases my skills in Next.js and Tailwind CSS.I designed a clean and responsive layout with circular images and centered text.It demonstrates my ability to handle images and create user freindly interface.
        </h2>
      {/* Bottom Image */}
      <img src="/fakhra.jpg" alt="Bottom Image" width={200} height={200} className="rounded-full object-cover"/>
      <h3 className="text-1x1 font-bold text-purple-700">
        Fakhra Sultan AI Developer
      </h3>
    </div>

      
    </div>
      
    </div>
  )
}

export default page
