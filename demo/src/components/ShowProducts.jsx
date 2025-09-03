import React from 'react'

const ShowProducts = () => {
    let products=[
        {id :1,
            title:'iphone 15',price :160000
        },
        {
            id:2,
            title:'samsung s23 ultra',price:152999
        }
    ]
  return (
    <div>
      <h1>Products</h1>
      {products.map((data)=><div key={data.id}>
        <h1>Title = {data.title} </h1> 
        <h1>Price = {data.price}</h1>
      </div>)}
    </div>
  )
}

export default ShowProducts;
