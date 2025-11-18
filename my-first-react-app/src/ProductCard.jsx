
import './ProductCard.css';

const ProductCard = ({ 
  image, 
  name, 
  price, 
  description, 
  onAddToCart 
}) => {
  return (
    <div className="product-card">
      <div className="product-image-container">
        <img 
          src={image} 
          alt={name} 
          className="product-image"
        />
      </div>
      
      <div className="product-details">
        <h3 className="product-name">{name}</h3>
        
        <div className="product-price">RM{price}</div>
        
        <p className="product-description">{description}</p>
        
        <button 
          className="add-to-cart-btn"
          onClick={onAddToCart}
        >
          Add Now to Cart Button
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
