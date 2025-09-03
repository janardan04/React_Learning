import React from 'react'

const Person2 = ({name,age,salary,ram}) => {
  return (
    <div>
      <h2>Name : {name}</h2>
      <h2>Age : {age}</h2>
      <h2>Salary : {salary}</h2>
      <h3>ram:{ram}</h3>
    </div>
  )
}

export default Person2;
