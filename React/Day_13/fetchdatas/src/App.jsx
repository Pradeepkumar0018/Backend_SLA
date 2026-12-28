import { useState, useEffect } from 'react'
import Timer from './components/Timer'
import Combined from './components/Combined'

function App() {

    const [count, setCount] = useState(0)
    const [showTimer, setShowTimer] = useState(false)
    const [showTimeout, setShowTimeout] = useState(false)
    const [showCombined, setShowCombined] = useState(false)

    // Task 1: With dependency array
    useEffect(() => {
        console.log("Task 1 - Count value:", count)
    }, [count])

    // Task 2: Without dependency array
    useEffect(() => {
        console.log("Task 2 - Every render:", count)
    })

    // Task 4: setTimeout with cleanup
    useEffect(() => {

        if (!showTimeout) return

        const timeoutId = setTimeout(() => {
            console.log("One-time message after 3 seconds")
        }, 3000)

        return () => {
            clearTimeout(timeoutId)
        }

    }, [showTimeout])

    return (
        <>
            <h1>Task 1: Dependency Array</h1>

            <p>Count: {count}</p>

            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>

            <hr />

            <h1>Task 2: Without Dependency Array</h1>

            <p>Check console whenever the component renders.</p>

            <hr />

            <h1>Task 3: Timer</h1>

            <button onClick={() => setShowTimer(!showTimer)}>
                {showTimer ? "Stop Timer" : "Start Timer"}
            </button>

            {showTimer && <Timer />}

            <hr />

            <h1>Task 4: Timeout</h1>

            <button onClick={() => setShowTimeout(!showTimeout)}>
                {showTimeout ? "Cancel Timeout" : "Start Timeout"}
            </button>

            <hr />

            <h1>Task 5: Combined Counter</h1>

            <button onClick={() => setShowCombined(!showCombined)}>
                {showCombined ? "Unmount Combined" : "Mount Combined"}
            </button>

            {showCombined && <Combined />}

        </>
    )
}

export default App