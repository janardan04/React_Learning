import React from 'react'

const Events = ({num}) => {
    const handleClick =() =>{
        alert("You Click the button");
    }
    const addition=(a)=>{
        alert(a+20);
    }
  return (
    <div>
      <h1>We are learning events</h1>
      <button onMouseOver={handleClick}>Click this Button</button>
      <button onClick={()=>addition(num)}>Addition</button>
    </div>
  )
}

export default Events
