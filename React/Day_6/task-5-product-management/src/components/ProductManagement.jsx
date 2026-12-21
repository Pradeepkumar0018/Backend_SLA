import React, { useState } from 'react'

function ProductManagement() {
  const [product, setProduct] = useState({ name: 'Laptop', price: 45000, stock: 10 })
  const [brand, setBrand] = useState('')
  const [price, setPrice] = useState('45000')

  function deleteBrand() {
    setProduct(previous => {
      const { brand: removedBrand, ...remaining } = previous
      return remaining
    })
  }

  return (
    <main>
      <h1>Product Management</h1>
      <form onSubmit={event => {
        event.preventDefault()
        if (brand.trim()) setProduct(previous => ({ ...previous, brand: brand.trim() }))
      }}>
        <label>Brand <input required value={brand} onChange={event => setBrand(event.target.value)} /></label>{' '}
        <button>Add Brand</button>{' '}
        <button type="button" onClick={deleteBrand}>Delete Brand</button>
      </form>
      <form onSubmit={event => {
        event.preventDefault()
        if (price !== '' && Number(price) >= 0) setProduct(previous => ({ ...previous, price: Number(price) }))
      }}>
        <label>Price <input type="number" min="0" step="any" required value={price} onChange={event => setPrice(event.target.value)} /></label>{' '}
        <button>Update Price</button>
      </form>
      <p>
        <button onClick={() => setProduct(previous => ({ ...previous, stock: previous.stock + 1 }))}>Increase Stock</button>{' '}
        <button onClick={() => setProduct(previous => ({ ...previous, stock: Math.max(0, previous.stock - 1) }))}>Decrease Stock</button>{' '}
        <button onClick={() => {
          const discountedPrice = Math.round(product.price * 0.9 * 100) / 100
          setProduct(previous => ({ ...previous, price: Math.round(previous.price * 0.9 * 100) / 100 }))
          setPrice(String(discountedPrice))
        }}>Apply 10% Discount</button>
      </p>
      <h2>Current Product</h2>
      <pre>{JSON.stringify(product, null, 2)}</pre>
    </main>
  )
}

export default ProductManagement
