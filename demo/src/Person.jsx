import React from 'react'
import "./index.css"
import Superman from './Superman'
const Person = () => {
    

  const person = {
    name : 'Jayesh',
    age :22,
    email : "janardhanborse2003@gmail.com",
    pincode : 423206
  }
  const product={
    title : "iphone",
    model : "Iphone 17",
    price : 134000
  }

  return (
    <div class ="demo">
      <h1>Hello {person.name} age = {person.age} email = {person.email} </h1>
      <h1>pincode = {person.pincode}</h1>
      
      <h2>Title = {product.title}</h2>
      <h2>Model = {product.model}</h2>
      <h2>Price = {product.price}</h2>
      <Superman/>
    </div>
  )
}

export default Person
