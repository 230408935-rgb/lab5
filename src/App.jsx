import { useState } from 'react'
import ProductList from './components/ProductList.jsx'

function App() {
  const [showProducts, setShowProducts] = useState(false)
  const [name, setName] = useState('')

  function handleToggle() {
    setShowProducts(!showProducts)
  }

  function handleNameChange(event) {
    setName(event.target.value)
  }

  return (
    <main style={{ maxWidth: '480px', margin: '32px auto', padding: '0 16px', fontFamily: 'system-ui, sans-serif' }}>
      <h1>React Product Dashboard</h1>

      <label>
        Your name{' '}
        <input type="text" value={name} onChange={handleNameChange} />
      </label>
      <p>Hello, {name}</p>

      <button onClick={handleToggle}>
        {showProducts ? 'Hide Products' : 'Show Products'}
      </button>

      {showProducts && <ProductList />}
    </main>
  )
}

export default App