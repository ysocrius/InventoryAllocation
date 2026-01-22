import { useState } from 'react'
import './App.css'

function App() {
  const [productId, setProductId] = useState('p1')
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)

  const handleOrder = async (e) => {
    e.preventDefault()
    setMessage('Processing...')
    setIsError(false)

    try {
      const response = await fetch('http://localhost:3000/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, quantity: parseInt(quantity) })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Order failed')
      }

      setMessage(`Order Successful! ID: ${data.id}`)
    } catch (error) {
      setIsError(true)
      setMessage(error.message)
    }
  }

  return (
    <div className="container">
      <h1>Inventory Order System</h1>
      <div className="card">
        <form onSubmit={handleOrder}>
          <div className="form-group">
            <label>Product:</label>
            <select value={productId} onChange={(e) => setProductId(e.target.value)}>
              <option value="p1">Laptop (p1) - Stock: 5</option>
              <option value="p2">Phone (p2) - Stock: 10</option>
            </select>
          </div>

          <div className="form-group">
            <label>Quantity:</label>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>

          <button type="submit">Place Order</button>
        </form>
      </div>

      {message && (
        <div className={`message ${isError ? 'error' : 'success'}`}>
          {message}
        </div>
      )}
    </div>
  )
}

export default App
