import { useMemo, useState } from 'react'
import './App.css'

// Represents a purchasable product
export class Product {
  id: number
  name: string
  price: number

  constructor(id: number, name: string, price: number) {
    this.id = id
    this.name = name
    this.price = price
  }
}

// Represents a product + quantity in the cart
export class ShoppingCartItem {
  product: Product
  quantity: number

  constructor(product: Product, quantity: number = 1) {
    this.product = product
    this.quantity = quantity
  }

  getTotalPrice(): number {
    return this.product.price * this.quantity
  }
}

// Cart that stores items and helper methods
export class ShoppingCart {
  items: ShoppingCartItem[]

  constructor(items: ShoppingCartItem[] = []) {
    this.items = items
  }

  addItem(product: Product, quantity = 1) {
    const existing = this.items.find((item) => item.product.id === product.id)
    if (existing) {
      existing.quantity += quantity
    } else {
      this.items.push(new ShoppingCartItem(product, quantity))
    }
  }

  removeItem(productId: number) {
    this.items = this.items.filter((item) => item.product.id !== productId)
  }

  getTotal(): number {
    return this.items.reduce((sum, item) => sum + item.getTotalPrice(), 0)
  }

  getTotalItems(): number {
    return this.items.reduce((sum, item) => sum + item.quantity, 0)
  }

  displayItems(): string[] {
    return this.items.map(
      (item) =>
        `${item.product.name} — ${item.quantity} × $${item.product.price.toFixed(2)} = $${item
          .getTotalPrice()
          .toFixed(2)}`
    )
  }

  clone(): ShoppingCart {
    const clonedItems = this.items.map(
      (item) => new ShoppingCartItem(item.product, item.quantity)
    )
    return new ShoppingCart(clonedItems)
  }
}

function formatCurrency(value: number) {
  return `$${value.toFixed(2)}`
}

const inventory = [
  new Product(1, 'Colombian Coffee Beans', 12.5),
  new Product(2, 'Matcha Powder', 18),
  new Product(3, 'Dark Chocolate Bar', 4.75),
  new Product(4, 'Granola Mix', 8.25),
]

function App() {
  const [cart, setCart] = useState(new ShoppingCart())

  const addToCart = (product: Product) => {
    setCart((current) => {
      const updated = current.clone()
      updated.addItem(product, 1)
      return updated
    })
  }

  const removeFromCart = (productId: number) => {
    setCart((current) => {
      const updated = current.clone()
      updated.removeItem(productId)
      return updated
    })
  }

  const displayLines = useMemo(() => cart.displayItems(), [cart])

  return (
    <main className="page">
      <header>
        <p className="eyebrow">OOP exercise</p>
        <h1>Shopping Cart Demo</h1>
        <p className="lede">
          Products and cart are powered by the Product, ShoppingCartItem, and
          ShoppingCart classes.
        </p>
      </header>

      <section className="grid">
        {inventory.map((product) => (
          <article key={product.id} className="card">
            <div>
              <p className="small">Product #{product.id}</p>
              <h2>{product.name}</h2>
              <p className="price">{formatCurrency(product.price)}</p>
            </div>
            <button onClick={() => addToCart(product)}>Add to cart</button>
          </article>
        ))}
      </section>

      <section className="cart">
        <div className="cart__header">
          <div>
            <p className="eyebrow">ShoppingCart</p>
            <h2>Your Cart</h2>
          </div>
          <div className="pill">
            {cart.getTotalItems()} items • {formatCurrency(cart.getTotal())}
          </div>
        </div>

        {cart.items.length === 0 ? (
          <p className="muted">Cart is empty. Add something above.</p>
        ) : (
          <div className="cart__table">
            {cart.items.map((item) => (
              <div key={item.product.id} className="row">
                <div>
                  <strong>{item.product.name}</strong>
                  <p className="small">{formatCurrency(item.product.price)} each</p>
                </div>
                <div className="qty">× {item.quantity}</div>
                <div className="total">{formatCurrency(item.getTotalPrice())}</div>
                <button
                  className="ghost"
                  onClick={() => removeFromCart(item.product.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="display">
          <p className="eyebrow">displayItems()</p>
          {displayLines.length === 0 ? (
            <p className="muted">No items to display.</p>
          ) : (
            <ul>
              {displayLines.map((line, idx) => (
                <li key={idx}>{line}</li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  )
}

export default App
