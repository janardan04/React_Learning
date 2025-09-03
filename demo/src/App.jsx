import React from 'react'
import "./index.css";
import Person2 from './components/Person2';
import Superman from './Superman';
import { Latest } from './components/Latest';
import Product from './components/Product';
import Person3 from './components/Person3'
import Laptop from './components/Laptop';
import Events from './components/Events';
import Counter from './components/Counter';
import ShowProducts from './components/ShowProducts';
import FilterProduct from './components/FilterProduct';
const App = () => {

  return (
    <>
      <div>
        {/* <h1>App is entry point</h1>
      <Latest />
      {/* <Person /> */}
        {/* <Product title="Iphone 17 Pro"
        Brand="Apple"
        Price={123999}
        Ram="8GB"
        Rom="128GB"
        Camera="200Pixels" />
      <Product title="Galaxy S24 Ultra"
        Brand="SAMSUNG"
        Price={156200} />
      <Product title="Mototrola Edge 60"
        Brand="Moto"
        Price={29999} />

      <Superman></Superman> */}
      </div>
      <div>
        {/* <Person2 name= "Suman" age="18" salary={12666}/>
      <Person2 name= "IronMan" age = "43" salary = {9896669999}/>
      <Person2 name= "Superman" age = "650" salary = {19655555} ram = "ram"/> */}
      </div>
      <div>
        {/* <Person3 name = "Jayesh" age={22} panCard = {false}/> */}
      </div>
      <div>
        {/* 
        <Laptop brandname="Lenovo" model="IdeapadGaming" price={64000} />
        <Laptop brandname="HP" model="F15s" price={50000} />

        <Laptop brandname="Asus" model="Tuf F15" price={60000} /> */}

      </div>
      <div>
        {/* <Events num={300} /> */}
      </div>
      <div>
        {/* <Counter/> */}
      </div>
      <div>
          <ShowProducts/>
      </div>
      <div><FilterProduct/></div>
    </>
  )
}

export default App;
