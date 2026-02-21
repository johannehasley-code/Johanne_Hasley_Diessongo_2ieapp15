// import React from 'react'
// import Link from 'next/link'
// import Appel from '../../Components/EntetePage'
// import EntetePage from '../../Components/EntetePage'
// import Image from 'next/image'

// function Contacts() {
//   return (
//     <div>
//      <Image
//       src="https://tse1.mm.bing.net/th/id/OIP.-NZbXdVsZoG8sBc3qw6GEgHaHa?cb=defcachec2&rs=1&pid=ImgDetMain&o=7&rm=3"
//        alt="2iE Logo"
//        width={50}  
//        height={60}
//        className="mx-auto my-4 w-80 h-80 rounded-full p-4 "/>
//  <section className="min-h-screen bg-base-200 flex items-center justify-center px-4">
//       <div className="bg-base-300 border border-base-500 rounded-box p-8 w-full max-w-lg shadow-lg">
//         <h2 className="text-3xl font-bold text-center text-black-500 ">
//           Contactez-nous
//         </h2>

//         <p className="text-center text-base-content/80 mb-6">
//           Une question, une idée, ou juste envie de dire bonjour ?  
//           Remplissez le formulaire ci-dessous 👇
//         </p>

//         <form className="space-y-4">
//           <div>
//             <label className="label">Nom</label>
//             <input
//               type="text"
//               placeholder="Votre nom"
//               className="input input-bordered w-full"
//               required
//             />
//           </div>

//           <div>
//             <label className="label">Email</label>
//             <input
//               type="email"
//               placeholder="Votre email"
//               className="input input-bordered w-full"
//               required
//             />
//           </div>

//           <div>
//             <label className="label">Message</label>
//             <textarea
//               placeholder="Votre message..."
//               className="textarea textarea-bordered w-full h-32"
//               required
//             ></textarea>
//           </div>

//           <button type="submit" className="btn btn-neutral w-full mt-3">
//             Envoyer
//           </button>
//         </form>

//         <p className="text-center text-sm mt-6 text-base-content/70">
//           Vous pouvez aussi nous écrire à{" "}
//           <a href="mailto:contact@example.com" className="text-blue-500 underline">
//             contact@example.com
//           </a>
//         </p>
//       </div>
//     </section>

//  <EntetePage 
// Titre ="Contactez-nous"
// Titre2 ="Plateforme d'apprentissage et d'innovation"
// SousTitle ="2iE" 
// />
//     </div>
//   )
// }

// export default Contacts
'use client'
import React from 'react'
import Contact from '@/Components/Contact'
function page() {
  return (
    <div><Contact/></div>
  )
}

export default page