
'use client';
import Link from 'next/link'
import React from 'react'
import Image from 'next/image';
function Navbar() {
  return (
    <div>
<div className="navbar bg-base-100 shadow-sm fixed top-0">
  <div className="flex-1">
   <Link href="/Home"> <Image 
    src="https://tse1.mm.bing.net/th/id/OIP.-NZbXdVsZoG8sBc3qw6GEgHaHa?cb=defcachec2&rs=1&pid=ImgDetMain&o=7&rm=3"
    alt="2iE logo" 
    width="16"
    height="16"
    className="btn btn-ghost text-xl"/></Link>
  </div>
  <div className="flex-none">
    <ul className="menu menu-horizontal px-1">
      <li><Link href="/Home">Home</Link></li>
      {/* <li><Link href="Connexion">Connexion</Link></li> */}
      <li><Link href="Inscription">Inscription</ Link></li>
       <li><Link href="Apropos">Apropos</Link></li>
      <li><Link href="Contacts">Contacts</Link></li>

      <li>
        
      </li>
    </ul>
  </div>
</div>
    </div>
  )
}

export default Navbar

