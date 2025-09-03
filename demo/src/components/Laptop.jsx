import React from 'react'
import './laptop.css'
const Laptop = ({ brandname, model, price }) => {
    const obj = {
        //internal styling
        backgroundColor: 'white',
        padding: '5px',
        color: 'green',
        margin: '20px',
        border: '5px solid pink',
        borderRadius: '30px'

    }
    return (

        // <div
        //inline styling
        //  style={{backgroundColor : 'red',
        // padding : '10px',
        //  color : 'yellow',
        //  margin :'30px',
        //  border : '2px solid pink',
        //  borderRadius : '10px'}}>


        // internal css<div style={obj}>
        <div className='laptop'>
            <h1>Brand : {brandname}</h1>
            <h1>model : {model}</h1>
            <h1>Price : {price}</h1>
        </div>
    )
}

export default Laptop
