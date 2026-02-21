'use client';

import React from 'react'
import Link from "next/link";
import EntetePage1 from './EntetePage1';
import EntetePage2 from './EntetePage2';

interface TitrePage {
    Titre : string,
    Titre2 : string,
    SousTitle : string
}
const EntetePage = ({Titre , Titre2 , SousTitle } : TitrePage) => {

  return (
    <div>
<EntetePage1
Titre ={Titre} Titre2 ={Titre2} />

<EntetePage2
SousTitle ={SousTitle} />
</div>
  );
}


export default EntetePage