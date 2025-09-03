import React from 'react'

const Person3 = ({ name, age,panCard }) => {

    return (
        <div>
            <h1>Name : {name}</h1>
            <h2>
                {age > 18 ? <h1>You can Drive </h1> : <h1>You can not drive</h1>}
            </h2>
            <h2>{panCard && <p>You can open bank Account</p>}</h2>
        </div>
    )
}

export default Person3
