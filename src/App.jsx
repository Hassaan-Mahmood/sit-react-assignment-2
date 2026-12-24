import ProductList from './components/ProductList.jsx'

const products = [
  { id: 1, name: 'iPhone 15', price: 180000 },
  { id: 2, name: 'Samsung Galaxy S24', price: 165000 },
  { id: 3, name: 'AirPods Pro', price: 65000 },
  { id: 4, name: 'Apple Watch SE', price: 85000 },
  { id: 5, name: 'Dell Laptop', price: 140000 },
  { id: 6, name: 'HP Monitor', price: 35000 },
  { id: 7, name: 'Asus Keyboard', price: 12000 },
  { id: 8, name: 'Sony Headphones', price: 45000 },
  { id: 9, name: 'Acer Laptop', price: 110000 },
  { id: 10, name: 'Logitech Mouse', price: 8000 },
  { id: 11, name: 'Apple iPad', price: 95000 },
  { id: 12, name: 'Samsung Tablet', price: 55000 }
]

function App() {
  // 1) Sort by price (low to high)
  const sortedLowToHigh = [...products].sort((a, b) => a.price - b.price)

  // 2) Price greater than 45000, sorted high to low
  const above45000 = products
    .filter((product) => product.price > 45000)
    .sort((a, b) => b.price - a.price)

  // 3) Increase every price by 10%
  const increasedPrice = products.map((product) => ({
    ...product,
    price: product.price + product.price * 0.1
  }))

  // 4) Name starts with 'a' or 'A'
  const startsWithA = products.filter((product) =>
    product.name.toLowerCase().startsWith('a')
  )

  // 5) Top 3 most expensive products
  const top3 = [...products].sort((a, b) => b.price - a.price).slice(0, 3)

  // 6) Label each product below or above average price
  const totalPrice = products.reduce((sum, product) => sum + product.price, 0)
  const averagePrice = totalPrice / products.length
  const labeledProducts = products.map((product) => ({
    ...product,
    label: product.price > averagePrice ? 'Above average' : 'Below average'
  }))

  return (
    <div className="container">
      <h1>Products</h1>

      <section>
        <h2>1. All products sorted by price (low to high)</h2>
        <ProductList products={sortedLowToHigh} />
      </section>

      <section>
        <h2>2. Products with price greater than 45000 (high to low)</h2>
        <ProductList products={above45000} />
      </section>

      <section>
        <h2>3. All products after increasing price by 10%</h2>
        <ProductList products={increasedPrice} />
      </section>

      <section>
        <h2>4. Products whose name starts with A</h2>
        <ProductList products={startsWithA} />
      </section>

      <section>
        <h2>5. Top 3 most expensive products</h2>
        <ProductList products={top3} />
      </section>

      <section>
        <h2>6. Products labeled below or above average</h2>
        <p>Average price: Rs {Math.round(averagePrice).toLocaleString()}</p>
        <ProductList products={labeledProducts} showLabel />
      </section>
    </div>
  )
}

export default App
