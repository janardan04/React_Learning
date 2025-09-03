import React from 'react'

const Product = ({title,Brand,Price,Rom,Ram,Camera}) => {

  return (
    <div>
  <h2>Mobile name : {title}</h2>
  <h2>Mobile brand : {Brand}</h2>
  <h2>Mobile price : {Price}</h2>
  <h2>Mobile Ram : {Ram}</h2>
  <h2>Mobile Rom : {Rom}</h2>
  <h2>Mobile Camera : {Camera}</h2>
    </div>
  )
}

export default Product

