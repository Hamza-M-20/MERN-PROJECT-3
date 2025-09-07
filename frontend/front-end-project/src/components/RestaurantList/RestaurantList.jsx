import { Link } from "react-router-dom";

const RestaurantList = ({ restaurants }) => {
  return (
    <main className="min-h-screen bg-white text-gray-900 flex flex-col items-center pt-20">
      <div className="grid grid-cols-1 gap-8 w-3/4">
      {restaurants.map((restaurant) => (
        <Link key={restaurant._id} to={`/restaurants/${restaurant._id}`}>
          <p>{restaurant.name}</p>
        </Link>
      ))}
      </div>
    </main>
  );
};

export default RestaurantList;
