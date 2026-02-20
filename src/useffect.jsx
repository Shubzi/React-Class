import React, { useState, useEffect } from 'react'

const Useffect = () => {
  const [count, setCount] = useState(0)
  useEffect(()=>{
    console.log('button has been clicked.');
    document.title = `Clicked : ${count} times`
    
  })
  return (
    <>
      <p>{count}</p>
      <button onClick={()=>setCount(count + 1)}>Click</button>
      
    </>
  )
}

export default Useffect