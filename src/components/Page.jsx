import React, { useState } from 'react'

const Page = () => {
    const [num, setNum] = useState(0)
    const randNum = () => {
        setNum(num + 1)
        alert(`Account balance: ${setNum}`)
    }
    return (
        <>
            <h1>{num}</h1>
            <button onClick={randNum}>Click me</button>
        </>
    )
}

export default Page
