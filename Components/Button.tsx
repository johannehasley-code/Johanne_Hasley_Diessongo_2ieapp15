'use client';
import Link from 'next/link'
import React from 'react'





interface BtConnect {
    Connexion : string,
    Inscription : string,

}
const Access = ({Connexion , Inscription  } : BtConnect) => {

  return (

        <div className="flex justify-center mt-4 p-10">


              <Link
                href={"/Connexion"}
                className="btn btn-sm md:btn-md btn-outline btn-accent "
              >
                { Connexion}
               
              </Link>
              <Link
                href={"/Inscription"}
                className="btn btn-sm md:btn-md ml-9 btn-accent"
              >
                { Inscription}
               
              </Link>
        
          </div>


  );
}


export default Access