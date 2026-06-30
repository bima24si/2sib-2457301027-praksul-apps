import ProductCard from './ProductCard'
import Badge from './Badge'

function ProductSection({ title, products }) {
  return (
    <section className="demo-section" id="produk">
      <div className="section-heading">
        <Badge type="info">ProductCard</Badge>
        <h2>{title}</h2>
        <p>Data produk di-loop menjadi beberapa card.</p>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </section>
  )
}

export default ProductSection
