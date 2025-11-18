import { NavLink } from 'react-router-dom';

function Navigation() {
    return (
        <nav>
            <ul>
                {/* <li>
                    <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
                        Home
                    </NavLink>
                </li> */}
<li>
  <NavLink to="/Admin" className={({ isActive }) => (isActive ? 'active' : '')}>
    Admin Secret Room - Only If it is set True in App.jsx you can access
  </NavLink>
</li>
<li>
  <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
    Home
  </NavLink>
</li>
<li>
  <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'active' : '')}>
    Nested Route Example: Dashboard With Links Inside!
  </NavLink>
</li>

                <li>
                    <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>
                        About
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/contact" className={({ isActive }) => isActive ? 'active' : ''}>
                        Contact
                    </NavLink>
                </li>
                    <li>
         <NavLink to="/UserProfile/1" className={({ isActive }) => (isActive ? 'active' : '')}>
        User Profile (User 1)
     </NavLink>
 </li>
  <li>
  <NavLink to="/UserProfile/2" className={({ isActive }) => (isActive ? 'active' : '')}>
 User Profile (User 2)
 </NavLink>
    </li>
      <li>
  <NavLink to="/UserProfile/4" className={({ isActive }) => (isActive ? 'active' : '')}>
 User Profile (Jason ID:4)
 </NavLink>
    </li>

          <li>
            <NavLink
              to="/user-profile?id=123&category=tech"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              User Profile (ID 123, Tech)
            </NavLink>
          </li>

<li>
            <NavLink
              to="/user-profile?category=gaming"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              User Profile (Gaming)
            </NavLink>
          </li>




            </ul>
        </nav>
    );
}

export default Navigation;

