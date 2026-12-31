
import { useEffect, useState } from 'react'

function Task1() {

    const [products, setProducts] = useState([])
    const [search, setSearch] = useState('')

    useEffect(() => {
        fetch('https://fakestoreapi.com/products')
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.log(err))
    }, [])

    const filteredProducts = products.filter(item =>
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.price.toString().includes(search)
    )

    const formatPrice = (price) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR'
        }).format(price * 90)
    }

    return (
        <div>
            <h2>Task 1 - Product Search</h2>

            <input
                type="text"
                placeholder="Search by title or price"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div className="products">

                {filteredProducts.map(item => (
                    <div className="card" key={item.id}>

                        <img src={item.image} alt={item.title} />

                        <h3>{item.title}</h3>

                        <p>Price: {formatPrice(item.price)}</p>

                        <p>Category: {item.category}</p>

                    </div>
                ))}

                {filteredProducts.length === 0 && (
                    <h3>No products found</h3>
                )}

            </div>
        </div>
    )
}

export default Task1
