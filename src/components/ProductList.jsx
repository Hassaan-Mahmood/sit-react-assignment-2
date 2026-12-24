function ProductList({ products, showLabel }) {
  return (
    <ul className="product-list">
      {products.map((product) => (
        <li key={product.id}>
          <span>{product.name}</span>
          <span>
            Rs {product.price.toLocaleString()}
            {showLabel ? ` (${product.label})` : ''}
          </span>
        </li>
      ))}
    </ul>
  )
}

export default ProductList
