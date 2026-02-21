'use client';
'use client';

import React from 'react'
import Link from "next/link";

interface TitrePage {
    Titre : string,
    Titre2 : string,
   
}

const EntetePage1 = ({Titre , Titre2  } : TitrePage) => {

  return (

        <div>

            <h1 className="text-4xl md:text-5xl font-bold text-center">
                {Titre}   
             
            </h1>
            <h1 className="text-4xl md:text-5xl font-bold text-center text-color:blue">{Titre2}</h1>
           
        
          </div>


  );
}


export default EntetePage1