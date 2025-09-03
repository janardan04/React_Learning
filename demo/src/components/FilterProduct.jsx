import React from 'react'

const FilterProduct = () => {
   const product = [
  {
    id: 1,
    title: 'iPhone 15',
    category: 'Mobile',
    price: 160000
  },
  {
    id: 2,
    title: 'Samsung Tab24 Pro',
    category: 'Tablet',
    price: 59999
  },
  {
    id: 3,
    title: 'Lenovo Ideapad Gaming 3',
    category: 'Laptop',
    price: 69000
  },
  {
    id: 4,
    title: 'OnePlus 12R',
    category: 'Mobile',
    price: 45999
  },
  {
    id: 5,
    title: 'MacBook Air M3',
    category: 'Laptop',
    price: 124999
  },
  {
    id: 6,
    title: 'iPad Pro 13-inch',
    category: 'Tablet',
    price: 119999
  },
  {
    id: 7,
    title: 'Asus ROG Strix G16',
    category: 'Laptop',
    price: 149999
  },
  {
    id: 8,
    title: 'Xiaomi Redmi Note 13 Pro',
    category: 'Mobile',
    price: 23999
  },
  {
    id: 9,
    title: 'Google Pixel 8 Pro',
    category: 'Mobile',
    price: 99999
  },
  {
    id: 10,
    title: 'Dell XPS 15',
    category: 'Laptop',
    price: 189999
  },
  {
    id: 11,
    title: 'Samsung Galaxy Z Fold 6',
    category: 'Mobile',
    price: 154999
  },
  {
    id: 12,
    title: 'iPad Mini 7',
    category: 'Tablet',
    price: 49999
  }
];

    const filterdata = product.filter((data)=>data.category=='Tablet');
    console.log(filterdata)
  return (
    <div>
      <h1>Filter Product</h1>
    {filterdata.map((data)=> <div key={data.id}>
    <h1>{data.title}</h1>
    <h1>{data.price}</h1></div>)
    }
    </div>
  )
}

export default FilterProduct