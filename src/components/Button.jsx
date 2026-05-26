import React, { useState } from 'react'

const Button = () => {
    const [age, setAge] = useState(20)
    const [name, setName] = useState('John')
    const changeName = () => {
        setName('mercy')
    }
    return (
        <>
            <h1>{name} is now {age} years old</h1>
            <button onClick={() => setAge(age + 1)}>Click me</button>
            <button onClick={changeName}>Change-name</button>
            <p>{name} is a great person! in {age} years old</p>
        </>
    )
}

export default Button
