// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Navigation from './components/Navigation';
// import Home from './pages/Home';
// import About from './pages/About';
// import Contact from './pages/Contact';
// import UserProfile from './pages/UserProfile';
// import QueryString from './pages/QueryString';
// import Dashboard from './pages/Dashboard';
// import Overview from './components/Overview';
// import Settings from './components/Settings';
// import Admin from "./components/Admin";
// import ProtectedRoute from "./components/ProtectedRoute";



// function App() {
// const isAuthenticated = true;
// // const isAuthenticated = false;



//   return (
//     <div className="App">
//       <Router>
//         <Navigation />
//         <Routes>
//     <Route path="/" element={<Home />} />
//     <Route path="/about" element={<About />} />
//     <Route path="/contact" element={<Contact />} />
//     <Route path="/UserProfile/:id" element={<UserProfile/>} />
//     <Route path="/user-profile/" element={<QueryString/>} />
//     <Route path="/dashboard/" element={<Dashboard/>}>
//       <Route path="overview" element={<Overview/>} />
//       <Route path="settings" element={<Settings/>} />
     
//     </Route>
//     <Route path="/admin" element={
//           <ProtectedRoute isAuthenticated={isAuthenticated}>
//             <Admin />
//           </ProtectedRoute>
//         } />
//         </Routes>
//       </Router>


//     </div>
//   );
// }

// export default App;

/* Cd.. to back up one level in Terminal */
/* cd and tab at ur keyboard to show next folder and switch between workspaces */ 


/* UseMemo.jsx */
// import UseMemo from './UseMemo';


// function App() {
//   return (
//     <div className="App">
//         <UseMemo />

//     </div>

    
//   );
// }

// export default App;


/* UseCallBack.jsx */
// import UseCallBack from './UseCallBack';


// function App() {
//   return (
//     <div className="App">
//         <UseCallBack />

//     </div>

    
//   );/
// }

// export default App;

/* UseMemoHook.jsx */
import UseMemoHook from './UseMemoHook';


function App() {
  return (
    <div className="App">
        <UseMemoHook />

    </div>

    
  );
}

export default App;