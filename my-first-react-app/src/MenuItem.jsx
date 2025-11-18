

const Tag = ({ text }) => {
  let className = "menu-item-tag";
  if (text === "Vegetarian") {
    className += " tag-vegetarian";
  } else if (text === "Spicy") {
    className += " tag-spicy";
  }
  return <span className={className}>{text}</span>;
};

const MenuItem = ({ item }) => {
  const { name, price, description, tags, icon } = item;

  return (
    <div className="menu-item-card">
      <div className="menu-item-icon-name">
        <div className="menu-item-icon">{icon}</div>
        <div className="menu-item-details">
          <div className="menu-item-name">{name}</div>
          <div className="menu-item-price">{price}</div>
        </div>
      </div>
      <p className="menu-item-description">{description}</p>
      <div className="menu-item-footer">
        <div className="menu-item-tags">
          {tags.map(tag => <Tag key={tag} text={tag} />)}
        </div>
        <button className="order-button">Order Now</button>
      </div>
    </div>
  );

  
};

export default MenuItem;