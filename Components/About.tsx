// 'use  client';
// import React from 'react'

// function About() {
//   return (
//     <div>
// <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical">
//   <li>
//     <div className="timeline-middle">
//       <svg
//         xmlns="http://www.w3.org/2000/svg"
//         viewBox="0 0 20 20"
//         fill="currentColor"
//         className="h-5 w-5"
//       >
//         <path
//           fillRule="evenodd"
//           d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
//           clipRule="evenodd"
//         />
//       </svg>
//     </div>
//     <div className="timeline-start mb-10 md:text-end">
//       <time className="font-mono italic">1984</time>
//       <div className="text-lg font-black">First Macintosh computer</div>
//       The Apple Macintosh—later rebranded as the Macintosh 128K—is the original Apple Macintosh
//       personal computer. It played a pivotal role in establishing desktop publishing as a general
//       office function. The motherboard, a 9 in (23 cm) CRT monitor, and a floppy drive were housed
//       in a beige case with integrated carrying handle; it came with a keyboard and single-button
//       mouse.
//     </div>
//     <hr />
//   </li>
//   <li>
//     <hr />
//     <div className="timeline-middle">
//       <svg
//         xmlns="http://www.w3.org/2000/svg"
//         viewBox="0 0 20 20"
//         fill="currentColor"
//         className="h-5 w-5"
//       >
//         <path
//           fillRule="evenodd"
//           d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
//           clipRule="evenodd"
//         />
//       </svg>
//     </div>
//     <div className="timeline-end md:mb-10">
//       <time className="font-mono italic">1998</time>
//       <div className="text-lg font-black">iMac</div>
//       iMac is a family of all-in-one Mac desktop computers designed and built by Apple Inc. It has
//       been the primary part of Apple's consumer desktop offerings since its debut in August 1998,
//       and has evolved through seven distinct forms
//     </div>
//     <hr />
//   </li>
//   <li>
//     <hr />
//     <div className="timeline-middle">
//       <svg
//         xmlns="http://www.w3.org/2000/svg"
//         viewBox="0 0 20 20"
//         fill="currentColor"
//         className="h-5 w-5"
//       >
//         <path
//           fillRule="evenodd"
//           d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
//           clipRule="evenodd"
//         />
//       </svg>
//     </div>
//     <div className="timeline-start mb-10 md:text-end">
//       <time className="font-mono italic">2001</time>
//       <div className="text-lg font-black">iPod</div>
//       The iPod is a discontinued series of portable media players and multi-purpose mobile devices
//       designed and marketed by Apple Inc. The first version was released on October 23, 2001, about
//       8+1⁄2 months after the Macintosh version of iTunes was released. Apple sold an estimated 450
//       million iPod products as of 2022. Apple discontinued the iPod product line on May 10, 2022. At
//       over 20 years, the iPod brand is the oldest to be discontinued by Apple
//     </div>
//     <hr />
//   </li>
//   <li>
//     <hr />
//     <div className="timeline-middle">
//       <svg
//         xmlns="http://www.w3.org/2000/svg"
//         viewBox="0 0 20 20"
//         fill="currentColor"
//         className="h-5 w-5"
//       >
//         <path
//           fillRule="evenodd"
//           d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
//           clipRule="evenodd"
//         />
//       </svg>
//     </div>
//     <div className="timeline-end md:mb-10">
//       <time className="font-mono italic">2007</time>
//       <div className="text-lg font-black">iPhone</div>
//       iPhone is a line of smartphones produced by Apple Inc. that use Apple's own iOS mobile
//       operating system. The first-generation iPhone was announced by then-Apple CEO Steve Jobs on
//       January 9, 2007. Since then, Apple has annually released new iPhone models and iOS updates. As
//       of November 1, 2018, more than 2.2 billion iPhones had been sold. As of 2022, the iPhone
//       accounts for 15.6% of global smartphone market share
//     </div>
//     <hr />
//   </li>
//   <li>
//     <hr />
//     <div className="timeline-middle">
//       <svg
//         xmlns="http://www.w3.org/2000/svg"
//         viewBox="0 0 20 20"
//         fill="currentColor"
//         className="h-5 w-5"
//       >
//         <path
//           fillRule="evenodd"
//           d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
//           clipRule="evenodd"
//         />
//       </svg>
//     </div>
//     <div className="timeline-start mb-10 md:text-end">
//       <time className="font-mono italic">2015</time>
//       <div className="text-lg font-black">Apple Watch</div>
//       The Apple Watch is a line of smartwatches produced by Apple Inc. It incorporates fitness
//       tracking, health-oriented capabilities, and wireless telecommunication, and integrates with
//       iOS and other Apple products and services
//     </div>
//   </li>
// </ul>



//     </div>
//   )
// }

// export default About


'use client';
import React, { useState } from 'react';
import { 
  GraduationCap, 
  Globe, 
  Users, 
  TrendingUp, 
  Award,
  BookOpen,
  Droplets,
  Leaf,
  MapPin,
  Calendar
} from 'lucide-react';

function About() {
  const [activeIndex, setActiveIndex] = useState(null);

  const stats = [
    { icon: Users, value: '3000+', label: 'Étudiants' },
    { icon: Globe, value: '30+', label: 'Nationalités' },
    { icon: Award, value: '40+', label: 'Ans d\'excellence' },
    { icon: TrendingUp, value: '95%', label: 'Insertion pro' }
  ];

  const formations = [
    { 
      icon: Droplets, 
      title: 'Génie de l\'Eau', 
      desc: 'Gestion des ressources en eau, hydraulique urbaine et rurale',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      icon: Leaf, 
      title: 'Génie de l\'Environnement', 
      desc: 'Gestion des déchets, assainissement, études d\'impact',
      color: 'from-green-500 to-emerald-500'
    },
    { 
      icon: BookOpen, 
      title: 'Génie Énergétique', 
      desc: 'Énergies renouvelables, efficacité énergétique',
      color: 'from-yellow-500 to-orange-500'
    },
    { 
      icon: MapPin, 
      title: 'Génie Civil', 
      desc: 'Infrastructures, bâtiments, ouvrages d\'art',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const missions = [
    {
      year: '1970',
      title: 'Fondation',
      desc: 'Création de l\'école pour former des ingénieurs en hydraulique',
      position: 'left'
    },
    {
      year: '1990',
      title: 'Extension',
      desc: 'Ouverture à l\'environnement et aux énergies',
      position: 'right'
    },
    {
      year: '2010',
      title: 'Rayonnement',
      desc: 'Reconnaissance internationale et partenariats mondiaux',
      position: 'left'
    },
    {
      year: '2024',
      title: 'Innovation',
      desc: 'Centre d\'excellence en développement durable',
      position: 'right'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      
      {/* Hero Section - Version simplifiée pour ne pas cacher la navbar */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 text-white pt-24 pb-16">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">Institut 2iE</h1>
          <p className="text-xl">Institut International d'Ingénierie de l'Eau et de l'Environnement</p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <div className="bg-white/20 backdrop-blur-lg rounded-lg px-6 py-3 hover:bg-white/30 transition-all duration-300 cursor-pointer">
              <Calendar className="inline-block mr-2" size={20} />
              Fondé en 1970
            </div>
            <div className="bg-white/20 backdrop-blur-lg rounded-lg px-6 py-3 hover:bg-white/30 transition-all duration-300 cursor-pointer">
              <MapPin className="inline-block mr-2" size={20} />
              Ouagadougou, Burkina Faso
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container mx-auto px-6 -mt-10 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-xl p-6 text-center transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 group cursor-pointer"
              >
                <div className="bg-gradient-to-br from-blue-600 to-green-600 w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center group-hover:rotate-6 transition-transform duration-300">
                  <Icon className="text-white" size={32} />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">{stat.value}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Formations Grid */}
      <div className="container mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
          Nos <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600">Formations</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {formations.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group relative bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                <div className="p-8 text-center relative">
                  <div className={`bg-gradient-to-br ${item.color} w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                    <Icon className="text-white" size={40} />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 text-gray-800">{item.title}</h3>
                  <p className="text-gray-600 mb-4">{item.desc}</p>
                  
                  <div className={`h-1 w-0 group-hover:w-full bg-gradient-to-r ${item.color} transition-all duration-500 mx-auto`}></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Timeline Section */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 py-24">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-white">
            Notre Histoire
          </h2>
          
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-white/30 hidden md:block"></div>
            
            <div className="space-y-12">
              {missions.map((mission, index) => (
                <div key={index} className={`flex flex-col md:flex-row ${mission.position === 'right' ? 'md:flex-row-reverse' : ''} items-center gap-8`}>
                  
                  {/* Timeline dot */}
                  <div className="relative flex items-center justify-center w-12 h-12 bg-white rounded-full shadow-lg z-10 order-first md:order-none">
                    <div className="w-4 h-4 bg-gradient-to-r from-blue-600 to-green-600 rounded-full animate-pulse"></div>
                  </div>
                  
                  {/* Content card */}
                  <div className={`flex-1 group`}>
                    <div className={`bg-white rounded-2xl shadow-xl p-8 transform transition-all duration-500 hover:scale-105 hover:shadow-2xl ${
                      mission.position === 'right' ? 'md:ml-12' : 'md:mr-12'
                    }`}>
                      <time className="inline-block px-4 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-full font-bold mb-4">
                        {mission.year}
                      </time>
                      <h3 className="text-2xl font-bold text-gray-800 mb-3">{mission.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{mission.desc}</p>
                      
                      {/* Hover effect overlay */}
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-green-600 opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="container mx-auto px-6 py-24 text-center">
        <h2 className="text-4xl font-bold mb-6 text-gray-800">
          Prêt à rejoindre l'excellence ?
        </h2>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          Intégrez une institution de renommée internationale et formez-vous aux métiers d'avenir
        </p>
        <button className="group relative bg-gradient-to-r from-blue-600 to-green-600 text-white px-12 py-4 rounded-full text-lg font-bold overflow-hidden shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300">
          <span className="relative z-10">Candidater maintenant</span>
          <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left opacity-20"></div>
        </button>
      </div>
    </div>
  );
}

export default About;