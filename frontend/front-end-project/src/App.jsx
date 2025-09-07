import { useState, useEffect, useContext } from 'react'
import './App.css' 
import NavBar from './components/NavBar/NavBar'
import { Routes, Route } from 'react-router-dom'
import SignUpForm from "./components/SignUpForm/SignUpForm";
import SignInForm from './components/SignInForm/SignInform';
import Home from './components/Home/Home';
import MainPage from './components/MainPage/MainPage';
import { UserContext } from './contexts/UserContexts';
import RestaurantList from './components/RestaurantList/RestaurantList'
import restaurantService from './services/restaurantService'
import RestaurantDetails from './components/RestaurantDetails/RestaurantDetails'
import ReviewForm from './components/ReviewForm/ReviewForm'

const App = () => {
  const { user } = useContext(UserContext);
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    if (!user) return;
    const fetchAllRestaurants = async () => {
      const restaurantsData = await restaurantService.index();
      console.log("restaurantsData:", restaurantsData)
      setRestaurants(restaurantsData || []);
    }
    fetchAllRestaurants();
  }, [user]);

  return (
    <div>
      <div>
        <NavBar />
      </div>

      <main>
        <Routes>
          <Route path="/" element={user ? <MainPage /> : <Home />} />
          <Route path="/sign-up" element={
            <div>
              <h1>Create an account</h1>
              <div>
                <SignUpForm />
              </div>
            </div>
          } />
          <Route path="/sign-in" element={
            <div>
              <h1>Sign in</h1>
              <div>
                <SignInForm />
              </div>
            </div>
          } />
          <Route path="/restaurants" element={
            <section>
              <h1>Restaurants</h1>
              <div>
                <RestaurantList restaurants={restaurants} />
              </div>
            </section>
          } />
          <Route path="/restaurants/:id" element={
            <section>
              <div>
                <RestaurantDetails />
              </div>
            </section>
          } />
        </Routes>
      </main>
    </div>
  )
}

export default App;

