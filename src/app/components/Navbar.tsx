import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div> 
      
      <Link href="/" className='"text-xl font-bold text-yellow-500 hover:text-yellow-400 flex gap-8'>Home</Link>

      <Link href="/about" className='"text-xl font-bold text-red-500 hover:text-yellow-400 flex gap-8'>About</Link>

      <Link href="contact" className='"text-xl font-bold text-green-500 hover:text-yellow-400 flex gap-8'>Contact</Link>
    </div>
  )
}

export default Navbar
