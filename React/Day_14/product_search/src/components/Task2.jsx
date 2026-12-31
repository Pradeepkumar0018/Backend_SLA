
import { useEffect, useState } from 'react'

function Task2() {

    const [categories, setCategories] = useState([])

    useEffect(() => {

        fetch('https://dummyjson.com/products?limit=0')
            .then(res => res.json())
            .then(data => {

                const uniqueCategories = [
                    ...new Set(data.products.map(item => item.category))
                ]

                setCategories(uniqueCategories)

            })
            .catch(err => console.log(err))

    }, [])

    return (
        <div>

            <h2>Task 2 - Unique Categories</h2>

            <div className="categories">

                {categories.map((category, index) => (

                    <button key={index}>
                        {category}
                    </button>

                ))}

            </div>

        </div>
    )
}

export default Task2
