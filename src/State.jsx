import React, {useState}from 'react'

const UseState = ()=>{
  const [count, setCount] = useState(0);
  const increase = ()=>{
    if (count < 10) {
      setCount(count + 1);
    }
  }
  
const decrease = ()=>{
    if (count > 0) {
      setCount(count - 1);
    }
  }

  return (
    <div>
      <p>{count}</p>
        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>Decrease</button>
    </div>
  )
}

export default UseState