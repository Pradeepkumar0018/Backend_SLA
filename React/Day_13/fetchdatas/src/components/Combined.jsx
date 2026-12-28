import { useState, useEffect } from 'react'

function Combined() {

    const [count, setCount] = useState(0)

    // First useEffect
    useEffect(() => {
        console.log("Task 5 - Count value:", count)
    }, [count])

    // Second useEffect
    useEffect(() => {

        const timerId = setInterval(() => {
            setCount(prev => prev + 1)
        }, 1000)

        return () => {
            clearInterval(timerId)
        }

    }, [])

    const handleClick = () => {
        setCount(count + 1)
    }

    return (
        <>
            <p>Combined Count: {count}</p>

            <button onClick={handleClick}>
                Increment
            </button>
        </>
    )
}

export default Combined