'use client';
 import React from 'react'
 import Appel from '@/Components/EntetePage'
import List from '@/Components/List'
 import Image from 'next/image';
import Access from '@/Components/Button';
import EntetePage1 from '@/Components/EntetePage1';
function Home() {
  return (
 <div>
      <Image
     src="https://tse1.mm.bing.net/th/id/OIP.-NZbXdVsZoG8sBc3qw6GEgHaHa?cb=defcachec2&rs=1&pid=ImgDetMain&o=7&rm=3"
       alt="2iE Logo"
      width={50}  
       height={60}
       className="mx-auto my-4 w-80 h-80 rounded-full p-4 "/>
 <h1 className="text-center text-3xl font-bold p-4">2iE website  </h1>


  <EntetePage1
 Titre ="Bienvenue sur le site de 2iE"
 Titre2 ="Plateforme d'apprentissage et d'innovation"

 />


 <p className="text-center">L’Institut International d’Ingénierie de l’Eau et de l’Environnement </p>

<List/>

 </div>
  )
}


export default Home


// app/Home/page.tsx (ou app/page.tsx selon votre structure)
// app/Home/page.tsx (ou app/page.tsx selon votre structure)


