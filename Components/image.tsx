import React from 'react'
import Image from 'next/image'
function image({source,width,height,alt}) {
  return (
    <div>
src={source}
Width={width}
Height={height}
Alt={alt}

</div>
  )
}

export default Image
