import React from 'react'
import { useState } from 'react';
const Counter = () => {
    const [counter,setCounter]=useState(10);
    const [product, setProduct]=useState({
        productn:'iphone',
        model:'17 pro',
        Rom:16,
        Ram:4
    })
    const increase = () =>{
        // counter++;
        setCounter(counter+1);
        console.log("counter = "+counter);
    }
    const decrease = () =>{
        // counter--;
        setCounter(counter-1);
        console.log("Counter = "+counter);
    }
    const ramincrease = () =>{
        
        setProduct({
            ...product,
            Ram:product.Ram*2
        });
    }
    const romincrease= ()=>{
        setProduct({...product,
        Rom:product.Rom*2});
    }
    const reset = () =>{
        // counter=0;
    
        setCounter(0);
        console.log("counter = "+counter)
    }
  return (
    <div>
      <h1>Counter {counter}</h1>
      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>
      <button onClick={reset}>Reset</button>
      <h1>{product.productn}</h1>
      <h1>{product.model}</h1>
      <h1>{product.Ram}</h1>
      <h1>{product.Rom}</h1>
      <button onClick={ramincrease}>Increase Ram</button>
      <button onClick={romincrease}>Increase Rom</button>
    </div>
  )
}

export default Counter;
