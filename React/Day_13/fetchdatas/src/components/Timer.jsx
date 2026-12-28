import { useState, useEffect } from 'react'

function Timer() {

    const [count, setCount] = useState(0)

    useEffect(() => {

        const timerId = setInterval(() => {
            setCount(prev => prev + 1)
        }, 1000)

        return () => {
            clearInterval(timerId)
        }

    }, [])

    return (
        <>
            <h2>Timer: {count}</h2>
        </>
    )
}

export default Timer