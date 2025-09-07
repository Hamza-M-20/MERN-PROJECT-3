import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { UserContext } from '../../contexts/UserContexts';

const NavBar = () => {
  const { user, SetUser} = useContext(UserContext)
  console.log("NavBar user:", user)
  const handleSignOut = () => {
    localStorage.removeItem('token')
    SetUser(null);
  }
    return (
        <nav className='py-3 bg-white'>
    {user ? ( 
      <div className='flex justify-center items-center space-x-6'>
       <span>  {user.username}</span>
         <span>
          <Link to="/">MainPage</Link>
       </span>
        <span>
          <Link to='/'onClick={handleSignOut} >Sign Out</Link>
       </span>
        <span>
          <Link to='/restaurants'>Restaurants</Link>
       </span>
      </div>
    ) : (
      <div className='flex justify-center items-center space-x-6'>
       <span>
          <Link to="/">Home</Link>
       </span>
        <span>
            <Link to="/sign-up">Sign Up</Link>
           </span>
          <span>
            <Link to="/sign-in">Sign In</Link>
         </span>
         </div>
    )}
        </nav>
    );
};

export default NavBar;