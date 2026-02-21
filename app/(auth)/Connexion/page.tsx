// 'use client';
// import React from 'react'
// import Appel from '../../Components/EntetePage'
// import EntetePage from '../../Components/EntetePage'
// import EntetePage1 from '@/Components/EntetePage1'
// import EntetePage2 from '@/Components/EntetePage2'
// import Image from 'next/image'
// import Link from 'next/link'
// import { useState } from 'react';




// const [Email,setEmail]=useState("")
// const [Password,setPassword]=useState("")


// const LoginData={
// email,
// password
// }




// function Connexion({goToRegister}) {
//   return (
    
//     <div style={{top:80,right:10,left:10,bottom:30}} className="pt-40">
//       <div>
//       <Image
//       src="https://tse1.mm.bing.net/th/id/OIP.-NZbXdVsZoG8sBc3qw6GEgHaHa?cb=defcachec2&rs=1&pid=ImgDetMain&o=7&rm=3"
//        alt="2iE Logo"
//        width={50}  
//        height={60}
//        className="mx-auto my-4 w-80 h-80 rounded-full p-4 "/>
      

//       </div>
//       <div>
//         <EntetePage1
// Titre ="Connexion à la plateforme 2iE"
// Titre2 ="Se connecter"/>


//       </div>

//    <form className="fieldset bg-base-300 border-base-500 rounded-box w-80 border p-5 mx-auto my-8 h-96 flex flex-col justify-center">
//       <h2 className="text-2xl font-semibold text-center text-black-500 ">
//         Connexion
//       </h2>

//       <fieldset className="fieldset mb-3">
//         <label className="label">Email</label>
//         <input type="email" className="input validator" placeholder="Email" required />
//       </fieldset>

//       <fieldset className="fieldset mb-3">
//         <label className="label">Password</label>
//         <input type="password" className="input validator" placeholder="Mot de passe" required />
//       </fieldset>

//      <Link href="/Apropos"> <button className="btn btn-neutral mt-4 center" type="submit" >
//         Se connecter
//       </button></Link>
//       <Link href="/Connexion"><button className="btn btn-ghost mt-2" type="reset">
//         Réinitialiser
//       </button></Link>

//       <p className="text-center text-sm mt-4">
//         Pas encore de compte ?{" "}
//         <Link href="/Inscription"
//           type="link"
          
//           className="text-blue-500 underline hover:text-blue-700"
//         >
//           S'inscrire
//         </Link>
//       </p>
      
//     </form>
    





//     </div>


//   )
// }

// export default Connexion
'use client'
import { useState } from 'react'
import Link from 'next/link'
import { EnvelopeIcon, LockClosedIcon } from '@heroicons/react/24/outline'
import { useRouter } from 'next/navigation';
export default function Login() {
  // Déclaration des variables
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')


  const router=useRouter()

  // Fonction de soumission
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Création du JSON des données
    const loginData = {
      email,
      password,
      remember
    }

    console.log('Données saisies :', JSON.stringify(loginData, null, 2))
alert ( JSON.stringify( loginData ) ) 

router.push('/Home')

    // Ici tu peux appeler ton API pour envoyer loginData
    // Exemple : fetch('/api/login', { method: 'POST', body: JSON.stringify(loginData) })
  }

  return (
    <section className="w-full min-h-screen flex items-center justify-center bg-gradient-to-b from-white via-blue-50/30 to-white px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-10">
        
        <h2 className="text-3xl font-extrabold text-gray-800 text-center mb-6">
          Connexion
        </h2>
        <p className="text-center text-gray-600 mb-8">
          Connectez-vous pour accéder à votre espace étudiant
        </p>

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Email */}
          <div className="relative">
            <EnvelopeIcon className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <LockClosedIcon className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              required
            />
          </div>

          {/* Remember me */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-gray-600">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 focus:ring-2 focus:ring-blue-500"
              />
              Se souvenir de moi
            </label>
            <Link href="/mot-de-passe-oublie" className="text-blue-600 hover:underline text-sm">
              Mot de passe oublié ?
            </Link>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-md hover:bg-blue-700 transition"
          >
            Se connecter
          </button>

          {error && <p className="text-red-500 text-center mt-2">{error}</p>}

        </form>

        {/* Footer */}
        <p className="mt-6 text-center text-gray-600">
          Pas encore de compte ?{" "}
          <Link href="/Inscription" className="text-blue-600 hover:underline">
            Créer un compte
          </Link>
        </p>

      </div>
    </section>
  )
}

// Optimiser l'application en ajoutant des feautures sur la page d'accueil comme un site web toujours avec les boutons de connexion et d'inscription; Une fois connecter il doit y avoir une liste d'étidiants(20) tableau avec photo+ nom+prénom+case cochable qui s'affiche + des boutons CRUD 
//En accueil= fenêtre de connexion sans le menu en navbar ;après connexion la liste des étudiants puis réapparition du menu; Maximum d'éléments possible dans le champ de l'inscription; 
// Dans le menu Apropos: ensemble d'éléments qui parle de 2ie qui exlique ce que l'école fait avec les éléments 4 sections environ;  
//Fenêtre de contact: contacts de lécole et en dessous afficher les cartes des différents membres de l'administration : responsabilité+nom+photo
// Créer un fichier json avec les 20 noms et l'indexer le composant list de daisy avec le fichier json 
