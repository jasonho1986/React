// import React from 'react';
// import RestaurantHeader from './RestaurantHeader';
// import MenuCategory from './MenuCategory';

// // 1. Create restaurant info object
// const restaurantInfo = {
//   restaurantName: "The React Bistro",
//   tagline: "Where every component is a delicious dish.",
//   rating: 4.5,
//   cuisine: "Modern American"
// };

// // 2. Create menu data object
// const menuData = {
//   Appetizers: [
//     {
//       id: 1,
//       name: "Caprese Skewers",
//       description: "Fresh mozzarella, cherry tomatoes, and basil drizzled with balsamic glaze.",
//       price: 8.99,
//       category: "Appetizers",
//       isVegetarian: true,
//       isSpicy: false,
//       image: "/images/caprese.jpg"
//     },
//     {
//       id: 2,
//       name: "Spicy Tuna Tartare",
//       description: "Diced Ahi tuna mixed with a fiery sriracha mayo, served with crispy wonton chips.",
//       price: 14.50,
//       category: "Appetizers",
//       isVegetarian: false,
//       isSpicy: true, // At least 1 spicy item
//       image: "/images/tuna.jpg"
//     },
//     {
//       id: 3,
//       name: "Garlic Knots",
//       description: "Homemade dough tied in knots, baked, and tossed in garlic butter and parsley.",
//       price: 6.00,
//       category: "Appetizers",
//       isVegetarian: true, // At least 2 vegetarian items
//       isSpicy: false,
//       image: "/images/knots.jpg"
//     }
//   ],
//   "Main Courses": [
//     {
//       id: 4,
//       name: "Grilled Salmon",
//       description: "Perfectly grilled Atlantic salmon with lemon-dill sauce and roasted asparagus.",
//       price: 24.99,
//       category: "Main Courses",
//       isVegetarian: false,
//       isSpicy: false,
//       image: "/images/salmon.jpg"
//     },
//     {
//       id: 5,
//       name: "Mushroom Risotto",
//       description: "Creamy Arborio rice cooked with wild mushrooms, Parmesan cheese, and truffle oil.",
//       price: 19.75,
//       category: "Main Courses",
//       isVegetarian: true,
//       isSpicy: false,
//       image: "/images/risotto.jpg"
//     },
//     {
//       id: 6,
//       name: "Steak Frites",
//       description: "8oz New York strip steak served with thin-cut french fries and a side of herb butter.",
//       price: 32.00,
//       category: "Main Courses",
//       isVegetarian: false,
//       isSpicy: false,
//       image: "/images/steak.jpg"
//     }
//   ],
//   Desserts: [
//     {
//       id: 7,
//       name: "Chocolate Lava Cake",
//       description: "Warm, gooey chocolate cake with a molten center, served with vanilla bean ice cream.",
//       price: 9.50,
//       category: "Desserts",
//       isVegetarian: true,
//       isSpicy: false,
//       image: "/images/lava.jpg"
//     }
//   ]
// };

// // 4. Create handleItemOrder function
// const handleItemOrder = (itemName, price) => {
//   const orderMessage = `Order Placed: ${itemName} - $${price.toFixed(2)}`;
  
//   // a. Display an alert with the order details
//   alert(orderMessage);
  
//   // b. Log the order to the console
//   console.log("--- NEW ORDER ---");
//   console.log(orderMessage);
//   console.log("-----------------");
// };

// const MenuApp = () => {
//   // Get category names for rendering
//   const categories = Object.keys(menuData);

//   return (
//     <div className="menu-app">
//       {/* 5a. Render RestaurantHeader with restaurant info */}
//       <RestaurantHeader {...restaurantInfo} />

//       <main className="menu-content">
//         <h2>Our Menu</h2>
        
//         {/* 5b. Render Three MenuCategory components for each category */}
//         {categories.map((categoryName) => (
//           <MenuCategory
//             key={categoryName}
//             categoryName={categoryName}
//             items={menuData[categoryName]}
//             onItemOrder={handleItemOrder} // 5c. Pass appropriate props
//           />
//         ))}
//       </main>
      
//       {/* Note: In a real React app, you would typically render this component inside index.js or App.js */}
//     </div>
//   );
// };

// export default MenuApp;