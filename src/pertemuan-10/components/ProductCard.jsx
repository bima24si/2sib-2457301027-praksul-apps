import Card from './Card'
import Badge from './Badge'
import Button from './Button'

function ProductCard({ image, title, category, price, description }) {
  return (
    <Card>
      <img className="product-image" src={image} alt={title} />
      <div className="product-body">
        <Badge type="info">{category}</Badge>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="product-footer">
          <strong>{price}</strong>
          <Button>Detail</Button>
        </div>
      </div>
    </Card>
  )
}

export default ProductCard
