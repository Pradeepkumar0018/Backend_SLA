
import { useEffect, useState } from 'react'

function Task3() {

    const [products, setProducts] = useState([])
    const [categories, setCategories] = useState([])
    const [search, setSearch] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('All')

    useEffect(() => {

        fetch('https://dummyjson.com/products?limit=0')
            .then(res => res.json())
            .then(data => {

                setProducts(data.products)

                const uniqueCategories = [
                    ...new Set(data.products.map(item => item.category))
                ]

                setCategories(uniqueCategories)

            })
            .catch(err => console.log(err))

    }, [])

    const formatPrice = (price) => {

        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR'
        }).format(price * 90)

    }

    const filteredProducts = products.filter(item => {

        const searchMatch =
            item.title.toLowerCase().includes(search.toLowerCase())

        const categoryMatch =
            selectedCategory === 'All' ||
            item.category === selectedCategory

        return searchMatch && categoryMatch

    })

    return (
        <div>

            <h2>Task 3 - Product Filtering</h2>

            <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="categories">

                <button
                    onClick={() => setSelectedCategory('All')}
                >
                    All
                </button>

                {categories.map((category, index) => (

                    <button
                        key={index}
                        onClick={() => setSelectedCategory(category)}
                    >
                        {category}
                    </button>

                ))}

            </div>

            <h3>Total Products: {filteredProducts.length}</h3>

            <div className="products">

                {filteredProducts.length === 0 ? (

                    <h3>No products found</h3>

                ) : (

                    filteredProducts.map(item => (

                        <div className="card" key={item.id}>

                            <img
                                src={item.thumbnail}
                                alt={item.title}
                            />

                            <h3>{item.title}</h3>

                            <p>Price: {formatPrice(item.price)}</p>

                            <p>Category: {item.category}</p>

                        </div>

                    ))

                )}

            </div>

        </div>
    )
}

export default Task3
