// import './App.css'
// import JSXExample from './JSXExamples.jsx'
// import Personalinfo from './components/Personalinfo.jsx'

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <h1>Welcome Jason!</h1>
//         <p>This is my first React component using visual code</p>
//         <p>Current time: {new Date().toLocaleTimeString()}</p>
//       </header>

//       <JSXExample />
//       <Personalinfo />
//     </div>



// export default App



//**** EXERCISE 15/10/2025 */

// import ProductCard from './ProductCard.jsx';
// import Dashboard from './Dashboard';
// import './App.css';

// function App() {
//   return <Dashboard />;
// }

// export default App;






// function App() {
//   const handleAddToCart = () => {
//     console.log('Product added to cart!');

//   };

//   return (


//     <div style={{ 
//       display: 'flex', 
//       gap: '20px', 
//       padding: '40px',
//       flexWrap: 'wrap',
//       justifyContent: 'center',
      
//       backgroundColor: '#f9fafb'
//     }}>
//       <ProductCard
//         image="https://plus.unsplash.com/premium_photo-1673967831980-1d377baaded2?ixlib=rb-4.1.0&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&amp"
//         name="1 X Meow Meow"
//         price="888.99"
//         description="Feed Me, Buy Me."
//         onAddToCart={handleAddToCart}
//       />
      
//       <ProductCard
//         image="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
//         name="Stupid Watch"
//         price="249.99"
//         description="Dont buy please get lost."
//         onAddToCart={handleAddToCart}
//       />
      
//       <ProductCard
//         image="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500"
//         name="Pervert Glasses"
//         price="1159.99"
//         description="Hide your eyes from preys."
//         onAddToCart={handleAddToCart}
//       />
//     </div>
//   );
// }

// export default App;





// import './App.css';

// // Component for the main header
// const Header = () => (
//   <header className="app-header">
//     <h1>The Meow Meow Vomit Restaurant</h1>
//     <p className="tagline">Where the cat is the Food.</p>
//     <p className="cuisine">Modern: <strong>Malaysia First Exotic Pet Eating</strong></p>
//     <div className="rating">
//       Rating: 
//       <span className="stars">⭐</span>
//       <span className="rating-value">(0.5)</span>
//     </div>
//   </header>
// );

// // Data for the menu items
// const menuData = [
//   // --- Appetizers ---
//   {
//     id: 1,
//     name: "Cat Got Skewers",
//     price: "RM 118.99",
//     description: "Fresh Kitten baked with mozzarella, cherry tomatoes, and basil drizzled with balsamic glaze.",
//     tags: ["Vegetarian"],
//     category: "Appetizers",
//     imageUrl: "https://plus.unsplash.com/premium_photo-1673967831980-1d377baaded2?ixlib=rb-4.1.0&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&amp"
//   },
//   {
//     id: 2,
//     name: "Meow2",
//     price: "RM 14.50",
//     description: "Diced Ahi tuna mixed with a fiery sriracha mayo, served with crispy wonton chips.",
//     tags: ["Spicy"],
//     category: "Appetizers",
//     imageUrl: "https://i.postimg.cc/fbSYwCq4/1.jpg"
//   },
//   {
//     id: 3,
//     name: "Meow3",
//     price: "RM 6.00",
//     description: "Homemade dough tied in knots, baked, and tossed in garlic butter and parsley.",
//     tags: ["Vegetarian"],
//     category: "Appetizers",
//     imageUrl: "https://i.postimg.cc/fbSYwCq4/1.jpg"
//   },
//   {
//     id: 4,
//     name: "Meow 4 ",
//     price: "RM 6.00",
//     description: "Homemade dough tied in knots, baked, and tossed in garlic butter and parsley.",
//     tags: ["Non-Vegetarian"],
//     category: "Appetizers",
//     imageUrl: "https://i.postimg.cc/fbSYwCq4/1.jpg"
//   },
//   // --- Main Course ---
//   {
//     id: 5,
//     name: "Grilled Cat Steak",
//     price: "RM 45.00",
//     description: "Marinated grilled Cat Boned Soft and tender!.",
//     tags: ["Non-Vegetarian"],
//     category: "Main Course",
//     imageUrl: "https://i.postimg.cc/fbSYwCq4/1.jpg"
//   },
//   {
//     id: 6,
//     name: "Creamy Cat Pasta",
//     price: "RM 38.50",
//     description: "Fettuccine pasta tossed in a rich cream sauce topped with meow meow favorites.",
//     tags: ["Seafood"],
//     category: "Main Course",
//     imageUrl: "https://i.postimg.cc/fbSYwCq4/1.jpg"
//   },
//   {
//     id: 7,
//     name: "Cat Vomit Vege Curry",
//     price: "RM25.00",
//     description: "A hearty meow mix of seasonal vegetables in a fragrant coconut milk curry, served with basmati rice.",
//     tags: ["Vegan", "Spicy"],
//     category: "Main Course",
//     imageUrl: "https://i.postimg.cc/fbSYwCq4/1.jpg"
//   },
//   // --- Dessert ---
//   {
//     id: 8,
//     name: "Black Cat Chocolate Cake",
//     price: "RM18.00",
//     description: "A Warm chocolate cake with a cat face on it.",
//     tags: ["Sweet"],
//     category: "Dessert",
//     imageUrl: "https://i.postimg.cc/fbSYwCq4/1.jpg"
//   },
//   {
//     id: 9,
//     name: "Tiramisu Meow",
//     price: "RM 16.50",
//     description: "Classic Italian dessert made from cat tender feet.",
//     tags: ["Sweet"],
//     category: "Dessert",
//     imageUrl: "https://i.postimg.cc/fbSYwCq4/1.jpg"
//   },
//   {
//     id: 10,
//     name: "Cheesie Meow cake",
//     price: "RM 15.00",
//     description: "Malaysian Cat Street style cheesecake with a graham cracker crust and a berry compote.",
//     tags: ["Sweet"],
//     category: "Dessert",
//     imageUrl: "https://i.postimg.cc/fbSYwCq4/1.jpg"
//   }
// ];


// // Component for a single menu item card
// const MenuItem = ({ item }) => {
//   const { name, price, description, tags, imageUrl } = item;

//   const Tag = ({ text }) => {
//     let className = "menu-item-tag";
//     if (text === "Vegetarian" || text === "Vegan") {
//       className += " tag-vegetarian";
//     } else if (text === "Spicy") {
//       className += " tag-spicy";
//     }
//     return <span className={className}>{text}</span>;
//   };

//   return (
//     <div className="menu-item-card">
//       <div className="menu-item-image-container">
//         <img src={imageUrl} alt={name} className="menu-item-image" />
//       </div>
//       <div className="menu-item-content">
//         <div className="menu-item-details">
//           <div className="menu-item-name">{name}</div>
//           <div className="menu-item-price">{price}</div>
//         </div>
//         <p className="menu-item-description">{description}</p>
//         <div className="menu-item-footer">
//           <div className="menu-item-tags">
//             {tags.map(tag => <Tag key={tag} text={tag} />)}
//           </div>
//           <button className="order-button">Order Now</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Main App component
// function App() {
//   const appetizers = menuData.filter(item => item.category === "Appetizers");
//   const mainCourses = menuData.filter(item => item.category === "Main Course");
//   const desserts = menuData.filter(item => item.category === "Dessert");

//   return (
//     <div className="app-container">
//       <Header />
      
//       <section className="menu-section">
//         <h2>Our Menu</h2>
        
//         {/* Appetizers Section */}
//         <h3 className="category-title">Appetizers</h3>
//         <div className="menu-items-grid">
//           {appetizers.map(item => (
//             <MenuItem key={item.id} item={item} />
//           ))}
//         </div>

//         {/* Main Course Section */}
//         <h3 className="category-title">Main Course</h3>
//         <div className="menu-items-grid">
//           {mainCourses.map(item => (
//             <MenuItem key={item.id} item={item} />
//           ))}
//         </div>

//         {/* Dessert Section */}
//         <h3 className="category-title">Dessert</h3>
//         <div className="menu-items-grid">
//           {desserts.map(item => (
//             <MenuItem key={item.id} item={item} />
//           ))}
//         </div>
//       </section>
//     </div>
//   );

  
// }

// export default App;



/** EXERCISE 3 */

// import './App.css';

// // Component for the main header
// const Header = () => (
//   <header className="app-header">
//     <h1>The Meow Meow Vomit Restaurant</h1>
//     <p className="tagline">Where the cat is the Food.</p>
//     <p className="cuisine">Modern: <strong>Malaysia First Exotic Pet Eating</strong></p>
//     <div className="rating">
//       Rating: 
//       <span className="stars">⭐</span>
//       <span className="rating-value">(0.5)</span>
//     </div>
//   </header>
// );

// // Data for the menu items
// const menuData = [
//   // --- Appetizers ---
//   {
//     id: 1,
//     name: "Cat Got Skewers",
//     price: "RM 118.99",
//     description: "Fresh Kitten baked with mozzarella, cherry tomatoes, and basil drizzled with balsamic glaze.",
//     tags: ["Non-Vegetarian"],
//     category: "Appetizers",
//     imageUrl: "https://plus.unsplash.com/premium_photo-1673967831980-1d377baaded2?ixlib=rb-4.1.0&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&amp"
//   },
//   {
//     id: 2,
//     name: "Naughty Cat on Satay Stick!",
//     price: "RM 14.50",
//     description: "Arghhhh, i am a bad cat. Help me eat me.",
//     tags: ["Spicy"],
//     category: "Appetizers",
//     imageUrl: "https://i.postimg.cc/fbSYwCq4/1.jpg"
//   },
//   {
//     id: 3,
//     name: "Pickie The Prickle Cat",
//     price: "RM 6.00",
//     description: "Homemade Kimchi Pirckle soaked in cat urine.",
//     tags: ["Vegetarian"],
//     category: "Appetizers",
//     imageUrl: "https://i.postimg.cc/fbSYwCq4/1.jpg"
//   },
//   {
//     id: 4,
//     name: "FurrBall Meatballs ",
//     price: "RM 6.00",
//     description: "Homemade Cat Shape looking meatballs with unknow meat inside.",
//     tags: ["Non-Vegetarian"],
//     category: "Appetizers",
//     imageUrl: "https://i.postimg.cc/fbSYwCq4/1.jpg"
//   },
//   // --- Main Course ---
//   {
//     id: 5,
//     name: "Grilled Cat Steak",
//     price: "RM 45.00",
//     description: "Marinated grilled Cat Boned Soft and tender!.",
//     tags: ["Non-Vegetarian"],
//     category: "Main Course",
//     imageUrl: "https://i.postimg.cc/fbSYwCq4/1.jpg"
//   },
//   {
//     id: 6,
//     name: "Creamy Cat Pasta",
//     price: "RM 38.50",
//     description: "Fettuccine pasta tossed in a rich cream sauce topped with meow meow favorites.",
//     tags: ["Seafood"],
//     category: "Main Course",
//     imageUrl: "https://i.postimg.cc/fbSYwCq4/1.jpg"
//   },
//   {
//     id: 7,
//     name: "Cat Vomit Vege Curry",
//     price: "RM25.00",
//     description: "A hearty meow mix of seasonal vegetables in a fragrant coconut milk curry, served with basmati rice.",
//     tags: ["Vegan", "Spicy"],
//     category: "Main Course",
//     imageUrl: "https://i.postimg.cc/fbSYwCq4/1.jpg"
//   },
//   // --- Dessert ---
//   {
//     id: 8,
//     name: "Black Cat Chocolate Cake",
//     price: "RM18.00",
//     description: "A Warm chocolate cake with a cat face on it.",
//     tags: ["Sweet"],
//     category: "Dessert",
//     imageUrl: "https://i.postimg.cc/fbSYwCq4/1.jpg"
//   },
//   {
//     id: 9,
//     name: "Tiramisu Meow",
//     price: "RM 16.50",
//     description: "Classic Italian dessert made from cat tender feet.",
//     tags: ["Sweet"],
//     category: "Dessert",
//     imageUrl: "https://i.postimg.cc/fbSYwCq4/1.jpg"
//   },
//   {
//     id: 10,
//     name: "Cheesie Meow cake",
//     price: "RM 15.00",
//     description: "Malaysian Cat Street style cheesecake with a graham cracker crust and a berry compote.",
//     tags: ["Sweet"],
//     category: "Dessert",
//     imageUrl: "https://i.postimg.cc/fbSYwCq4/1.jpg"
//   }
//   // No items for "Promotional Items" to ensure it's empty
// ];

// // Component for a single menu item card
// const MenuItem = ({ item }) => {
//   const { name, price, description, tags, imageUrl } = item;

//   const Tag = ({ text }) => {
//     let className = "menu-item-tag";
//     if (text === "Vegetarian" || text === "Vegan") {
//       className += " tag-vegetarian";
//     } else if (text === "Spicy") {
//       className += " tag-spicy";
//       } else if (text === "Non-Vegetarian") { // <--- Added Non-Vegetarian tag
//     className += " tag-non-vegetarian";
//   } else if (text === "Seafood") { // <--- Added Seafood tag
//     className += " tag-seafood";
//     }
      
      
//       else if (text === "Sweet") { // <--- Added Seafood tag
//     className += " tag-sweet";
//     }
//     return <span className={className}>{text}</span>;
//   };

//   return (
//     <div className="menu-item-card">
//       <div className="menu-item-image-container">
//         <img src={imageUrl} alt={name} className="menu-item-image" />
//       </div>
//       <div className="menu-item-content">
//         <div className="menu-item-details">
//           <div className="menu-item-name">{name}</div>
//           <div className="menu-item-price">{price}</div>
//         </div>
//         <p className="menu-item-description">{description}</p>
//         <div className="menu-item-footer">
//           <div className="menu-item-tags">
//             {tags.map(tag => <Tag key={tag} text={tag} />)}
//           </div>
//           <button className="order-button">Order Now</button>
//         </div>
//       </div>
//     </div>
//   );
// };

// // Main App component
// function App() {
//   const appetizers = menuData.filter(item => item.category === "Appetizers");
//   const mainCourses = menuData.filter(item => item.category === "Main Course");
//   const desserts = menuData.filter(item => item.category === "Dessert");
//   const promotionalItems = menuData.filter(item => item.category === "Promotional Items");

//   return (
//     <div className="app-container">
//       <Header />
      
//       <section className="menu-section">
//         <h2>Our Menu</h2>
        
//         {/* Appetizers Section */}
//         <h3 className="category-title">Appetizers</h3>
//         <div className="menu-items-grid">
//           {appetizers.map(item => (
//             <MenuItem key={item.id} item={item} />
//           ))}
//         </div>

//         {/* Main Course Section */}
//         <h3 className="category-title">Main Course</h3>
//         <div className="menu-items-grid">
//           {mainCourses.map(item => (
//             <MenuItem key={item.id} item={item} />
//           ))}
//         </div>

//         {/* Dessert Section */}
//         <h3 className="category-title">Dessert</h3>
//         <div className="menu-items-grid">
//           {desserts.map(item => (
//             <MenuItem key={item.id} item={item} />
//           ))}
//         </div>

//         {/* Promotional Items Section */}
//         <h3 className="category-title">Promotional Items</h3>
//         {promotionalItems.length > 0 ? (
//           <div className="menu-items-grid">
//             {promotionalItems.map(item => (
//               <MenuItem key={item.id} item={item} />
//             ))}
//           </div>
//         ) : (
//           <p className="no-items-message">No items inside</p>
//         )}
//       </section>
//     </div>
//   );
// }

// export default App;




/* React Exercise 4 */
// import './App.css'
// import { useState } from 'react';

// function App() {
//   const [count, setCount] = useState(0);

//   const increment = () => setCount(count + 1);
//   const decrement = () => setCount(count - 1);
//   const reset = () => setCount(0);
  
//   return (
//   <div>
//     <h2>Count: {count}</h2>
//     <button onClick={increment}>+</button>
//     <button onClick={decrement}>-</button>
//     <button onClick={reset}>Reset</button>
//   </div>
// );
// }
// export default App;




/** EXAMPLE 1 */ 

// import './App.css'
// import Counter from './Counter';


// function App() {
//   return (
//     <div className="App">
//       <Counter/>
//     </div>
//   );
// }

// export default App;



/** EXAMPLE 2 , 3 & 4*/ 

// import './App.css'
// import UserProfile from './UserProfile';
// import UserForm from './UserForm';
// import TodoList from './TodoList';
// import TemperatureConverter from './TemperatureConverter';

// function App() {
//   return (
//     <div className="App">
//       <UserProfile />
//        <UserForm />
//   <TodoList />
//   <TemperatureConverter />
//     </div>

    
//   );
// }

// export default App;



/* Exercise 2 Shopping Cart */

// import './App.css'
// import ShoppingCart from './ShoppingCart';


// function App() {
//   return (
//     <div className="App">
    
//   <ShoppingCart />
//     </div>

    
//   );
// }

// export default App;




//* Personal Expense Tracker App */
// import './App.css'
// import PersonalExpenseTracker from './PersonalExpenseTracker';


// function App() {
//   return (
//     <div className="App">
    
//   <PersonalExpenseTracker />
//     </div>

    
//   );
// }

// export default App;


//* Event Handling Eventdemo.jsx */
// import './App.css'
// import EventDemo from './EventDemo';


// function App() {
//   return (
//     <div className="App">
    
//   <EventDemo />
//     </div>

    
//   );
// }

// export default App;



//* Event Handling Eventdemo.jsx */
// import './App.css'
// import InteractiveButton from './InteractiveButton';


// function App() {
//   return (
//     <div className="App">
    
//   <InteractiveButton />
//     return (

//     </div>

    
//   );
// }

// export default App;

//* KeyboardDemo.jsx */
// import './App.css'
// import KeyboardDemo from './KeyboardDemo';


// function App() {
//   return (
//     <div className="App">
    
//   <KeyboardDemo />
//     return (

//     </div>

    
//   );
// }

// export default App;


//* ContactForm.jsx */
// import './App.css'
// import ContactForm from './ContactForm';


// function App() {
//   return (
//     <div className="App">
//     <b>PLEASE FILL IN THE DETAILS</b>
//   <ContactForm />

//     </div>

    
//   );
// }

// export default App;

//* DynamicList.jsx */
// import './App.css'
// import DynamicList from './DynamicList';


// function App() {
//   return (
//     <div className="App">
//     <b>PLEASE FILL IN THE DETAILS</b>
//   <DynamicList />

//     </div>

    
//   );
// }

// export default App;


//* Exercise 1 ImageGallery.jsx */
// import './App.css'
// import ImageGallery from './ImageGallery';


// function App() {
//   return (
//     <div className="App">
//   <ImageGallery />

//     </div>

    
//   );
// }

// export default App;


//* Exercise 2 RealTime.jsx */
// import './App.css'
// import RealTime from './RealTime';


// function App() {
//   return (
//     <div className="App">
//   <RealTime />

//     </div>

    
//   );
// }

// export default App;


//* Exercise 3 InteractiveQuiz.jsx */
// import './App.css'
// import InteractiveQuiz from './InteractiveQuiz';


// function App() {
//   return (
//     <div className="App">
//   <InteractiveQuiz />

//     </div>

    
//   );
// }

// export default App;

//* Conditional Rendering EnhancedProductList.jsx */
// import './App.css'
// import ProductList from './ProductList'
// import EnhancedProductList from './EnhancedProductList';


// function App() {
//   return (
//     <div className="App">
    
//       <br />
      
//       {
//       }
 
//       {/* <EnhancedProductList />  */}
//       <br />

//       <ProductList
//         products={[
//           { id: 1, name: 'Laptop', price: 1200 },
//           { id: 2, name: 'Phone', price: 800 }
//         ]}
//       />

//       <br />

//       <h1>------------</h1>

//       <h3>Complex list with conditional elements</h3>

//       <EnhancedProductList
//         products={[
//           { id: 1, name: 'Camera', price: 2400 },
//           { id: 2, name: 'Earphones', price: 1200 },
//         ]}
//         userRole="admin"
//       />
//     </div> 
//     /* The closing parenthesis for return is here */
//   );
// }

// export default App;



//* Condtional Rendering Dashboard.jsx */
// import './App.css'
// import Dashboard from './Dashboard';


// function App() {
//   return (
//     <div className="App">
//   <Dashboard />

//     </div>

    
//   );
// }

// export default App;







//* Example 3 CommentsSystem.jsx */
// import './App.css'
// import CommentsSystem from './CommentsSystem';
// function App() {
//   return (
//     <div className="App">
//   <CommentsSystem />


//     </div>

    
//   );
// }

// export default App;


//* LifecycleDemo.jsx */
// import './App.css'
// import LifecycleDemo from './LifecycleDemo';
// function App() {
//   return (
//     <div className="App">
//   <LifecycleDemo />


//     </div>

    
//   );
// }

// export default App;


//* RealTimeClock.jsx */
// import './App.css'
// import RealTimeClock from './RealTimeClock';
// function App() {
//   return (
//     <div className="App">
//   <RealTimeClock />


//     </div>

    
//   );
// }

// export default App;


//* RealTimeClock.jsx */
// import './App.css'
// import WindowsTracker from './WindowsTracker';
// function App() {
//   return (
//     <div className="App">
//   <WindowsTracker />


//     </div>

    
//   );
// }

// export default App;

//* UserProfile1.jsx */
// import './App.css'
// import UserProfile1 from './UserProfile1';
// function App() {
//   return (
//     <div className="App">
//   <UserProfile1 />


//     </div>

    
//   );
// }

// export default App;


//* ChatSimulator.jsx */
// import './App.css'
// import ChatSimulator from './ChatSimulator';
// function App() {
//   return (
//     <div className="App">
//   <ChatSimulator />


//     </div>

    
//   );
// }

// export default App;


//* SystemMonitor.jsx */
// import React, { useState, useEffect, useRef, useCallback } from 'react';
// import './App.css'
// // Key for localStorage persistence
// const STORAGE_KEY = 'systemMonitorMetrics';

// // Configuration for simulation
// const UPDATE_INTERVAL_MS = 1000;
// const THRESHOLDS = {
//   cpu: 185,
//   memory: 190,
//   network: 195,
// };

// /**
//  * Custom hook to simulate and manage system metrics.
//  * @returns {object} The current metrics, alerts, and threshold values.
//  */
// const useSystemMetrics = () => {
//   const [metrics, setMetrics] = useState(() => {
//     // Initialize state from localStorage, defaulting to 0s if none is found
//     try {
//       const savedMetrics = localStorage.getItem(STORAGE_KEY);
//       return savedMetrics ? JSON.parse(savedMetrics) : { cpu: 0, memory: 0, network: 0 };
//     } catch (e) {
//       console.error("Could not load initial state from localStorage", e);
//       return { cpu: 0, memory: 0, network: 0 };
//     }
//   });
//   const [alerts, setAlerts] = useState({});
//   const intervalRefs = useRef({});

//   // Function to simulate a metric increase/decrease
//   const simulateMetric = useCallback((currentValue) => {
//     // Randomly change the value
//     const change = (Math.random() - 0.5) * 5; // Change between -2.5 and +2.5
//     let newValue = Math.min(100, Math.max(0, currentValue + change));

//     // Simple dampening/smoothing to keep it dynamic but prevent wild swings
//     newValue = (newValue * 0.95) + (50 * 0.05);
//     return parseFloat(newValue.toFixed(2));
//   }, []);

//   // --- 1. CPU Monitoring Effect ---
//   useEffect(() => {
//     intervalRefs.current.cpu = setInterval(() => {
//       setMetrics(prev => ({
//         ...prev,
//         cpu: simulateMetric(prev.cpu),
//       }));
//     }, UPDATE_INTERVAL_MS);

//     // Cleanup: Clear interval when component unmounts
//     return () => clearInterval(intervalRefs.current.cpu);
//   }, [simulateMetric]);

//   // --- 2. Memory Monitoring Effect ---
//   useEffect(() => {
//     intervalRefs.current.memory = setInterval(() => {
//       setMetrics(prev => ({
//         ...prev,
//         memory: simulateMetric(prev.memory),
//       }));
//     }, UPDATE_INTERVAL_MS + 100); // Slightly offset for variety

//     // Cleanup: Clear interval when component unmounts
//     return () => clearInterval(intervalRefs.current.memory);
//   }, [simulateMetric]);

//   // --- 3. Network Monitoring Effect ---
//   useEffect(() => {
//     intervalRefs.current.network = setInterval(() => {
//       setMetrics(prev => ({
//         ...prev,
//         network: simulateMetric(prev.network),
//       }));
//     }, UPDATE_INTERVAL_MS + 200); // Slightly offset for variety

//     // Cleanup: Clear interval when component unmounts
//     return () => clearInterval(intervalRefs.current.network);
//   }, [simulateMetric]);

//   // --- 4. Alert System Effect (Combined logic) ---
//   useEffect(() => {
//     const newAlerts = {};
//     for (const key in metrics) {
//       if (metrics[key] > THRESHOLDS[key]) {
//         newAlerts[key] = `${key.toUpperCase()} usage (${metrics[key]}%) is above the threshold of ${THRESHOLDS[key]}%.`;
//       }
//     }
//     setAlerts(newAlerts);
//   }, [metrics]);

//   return { metrics, alerts, THRESHOLDS };
// };

// // Main App Component
// const App = () => {
//   const { metrics, alerts, THRESHOLDS } = useSystemMetrics();

//   // --- 5. Data Persistence (Save to localStorage) ---
//   useEffect(() => {
//     const saveInterval = setInterval(() => {
//       try {
//         localStorage.setItem(STORAGE_KEY, JSON.stringify(metrics));
//         console.debug('Metrics saved to localStorage.');
//       } catch (error) {
//         console.error('Failed to save metrics to localStorage:', error);
//       }
//     }, 5000); // Save every 5 seconds

//     // Cleanup: Clear the save interval
//     return () => clearInterval(saveInterval);
//   }, [metrics]); // Dependency on metrics ensures we save the latest values

//   // Helper component for rendering a single metric
//   const MetricBar = ({ name, value, threshold }) => {
//     const isAlert = value >= threshold;
//     const colorClass = isAlert ? 'bg-red-500' : 'bg-indigo-500';
//     const textColor = isAlert ? 'text-red-600 font-extrabold' : 'text-gray-900';
//     const widthStyle = { width: `${Math.min(100, value)}%` };

//     return (
//       <div className="mb-6 p-4 bg-white rounded-lg shadow-md transition-all duration-300 hover:shadow-xl">
//         <div className="flex justify-between items-center mb-2">
//           <h3 className="text-xl font-semibold text-gray-700">{name.toUpperCase()}</h3>
//           <span className={`text-2xl ${textColor}`}>{value.toFixed(2)}%</span>
//         </div>
        
//         {/* Progress Bar */}
//         <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
//           <div
//             className={`h-full ${colorClass} transition-all duration-500 ease-out`}
//             style={widthStyle}
//             role="progressbar"
//             aria-valuenow={value}
//             aria-valuemin="0"
//             aria-valuemax="100"
//           ></div>
//         </div>

//         {/* Threshold indicator */}
//         <div className="text-sm mt-1 flex justify-between">
//           <span className="text-gray-500">Threshold: {threshold}%</span>
//           {isAlert && <span className="text-red-500 animate-pulse font-medium">HIGH USAGE</span>}
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 p-4 sm:p-8">
//       <div className="max-w-4xl mx-auto">
//         <header className="text-center py-6 mb-8 bg-white rounded-xl shadow-lg">
//           <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">
//             System Monitor Dashboard
//           </h1>
//           <p className="text-gray-500 mt-2">Real-time simulation using multiple React hooks.</p>
//         </header>

//         {/* Alert Box */}
//         {Object.keys(alerts).length > 0 && (
//           <div className="mb-8 p-4 bg-yellow-100 border-l-4 border-yellow-500 rounded-lg shadow-md transition-all duration-500">
//             <h2 className="text-2xl font-bold text-yellow-800 flex items-center mb-2">
//               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
//               </svg>
//               Critical Alerts Detected
//             </h2>
//             <ul className="list-disc list-inside text-yellow-700 space-y-1">
//               {Object.values(alerts).map((alert, index) => (
//                 <li key={index} className="font-medium">{alert}</li>
//               ))}
//             </ul>
//           </div>
//         )}

//         {/* Metrics Grid */}
//         <div className="grid md:grid-cols-3 gap-6">
//           <MetricBar name="CPU" value={metrics.cpu} threshold={THRESHOLDS.cpu} />
//           <MetricBar name="Memory" value={metrics.memory} threshold={THRESHOLDS.memory} />
//           <MetricBar name="Network" value={metrics.network} threshold={THRESHOLDS.network} />
//         </div>

//         <footer className="mt-12 text-center text-sm text-gray-400">
//           Data persistence enabled. Metrics are saved to browser's Local Storage every 5 seconds.
//           <br/>
//           (Requires `console.debug` to be visible to see save logs.)
//         </footer>
//       </div>
//     </div>
//   );
// };

// export default App;


//* UserManagement.jsx */
// import './App.css'
// import UserManagement from './UserManagement';
// function App() {
//   return (
//     <div className="App">
//   <UserManagement />


//     </div>

    
//   );
// }

// export default App;

//* NewsAggregator&WeatherApp.jsx */
// import './App.css'
// import NewsAggregator from './NewsAggregator';
// import WeatherApp from './WeatherApp';
// function App() {
//   return (
//     <div className="App">
//   <NewsAggregator />
//    <WeatherApp />


//     </div>

    
//   );
// }

// export default App;




//* ShoppingUserReducer.jsx */
// import './App.css'
// import ShoppingUseReducer from './ShoppingUseReducer';
// function App() {
//   return (
//     <div className="App">
//   <ShoppingUseReducer />


//     </div>

    
//   );
// }

// export default App;


//* FormUserReducer.jsx */
// import './App.css'
// import FormUseReducer from './FormUseReducer';
// function App() {
//   return (
//     <div className="App">
//   <FormUseReducer />


//     </div>

    
//   );
// }

// export default App;

//* TicTacToe.jsx */
// import './App.css'
// import TicTacToe from './TicTacToe';


// function App() {
//   return (
//     <div className="App">
//         <TicTacToe />

//     </div>

    
//   );
// }

// export default App;


//* ChatRoomUseReducer.jsx */
import './App.css'
import ChatRoom from './ChatRoom';


function App() {
  return (
    <div className="App">
        <ChatRoom />

    </div>

    
  );
}

export default App;





