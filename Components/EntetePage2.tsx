'use client';

import React from 'react'
import Link from "next/link";

interface TitrePage {
    
    SousTitle : string
}
const EntetePage2 = ({ SousTitle } : TitrePage) => {

  return (

        <div>

           
            <p className="py-6 text-gray-800 text-center">
                {SousTitle}
              
            </p>

        
          </div>


  );
}


export default EntetePage2;