import React from 'react'

const page = () => {
  return (
    <div> <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/bg.jpg')" }}
    >
      <div className="flex bg-white/80 p-6 rounded-xl shadow-lg gap-6 max-w-3xl">
        
        {/* Side Image */}
        <img
          src="/fakhra.jpg"
          alt="Side Image"
          width={200}
          height={250}
          className="rounded-lg object-cover"
        />

        {/* Text */}
        <div className="flex flex-col justify-center">
          <h1 className="text-2xl font-bold mb-2">
            My First Tailwind Project
          </h1>
          <p className="text-gray-600">
            This page is built with Next.js App Router and Tailwind CSS.
          </p>
        </div>

      </div>
    </div>

      
    </div>
  )
}

export default page
