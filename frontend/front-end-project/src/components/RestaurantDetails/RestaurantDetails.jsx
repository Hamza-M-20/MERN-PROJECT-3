import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import restaurantService from "../../services/restaurantService";
import ReviewForm from "../ReviewForm/ReviewForm";

const RestaurantDetails = () => {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);

  useEffect(() => {
    const fetchRestaurant = async () => {
      try {
        const res = await restaurantService.show(id);
        setRestaurant(res);
      } catch (err) {
        console.error("Error fetching restaurant:", err);
      }
    };
    fetchRestaurant();
  }, [id]);

  const handleRefresh = async () => {
    try {
      const data = await restaurantService.show(id);
      setRestaurant(data);
    } catch (err) {
      console.error("Error refreshing restaurant:", err);
    }
  };

  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const startEdit = (review) => {
    setEditingId(review._id);
    setEditText(review.text || "");
  };


  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  const saveEdit = async (reviewId) => {
    const text = editText.trim();
    if (!text) return; 
    try {
      await restaurantService.updateReview(id, reviewId, { text });
      setEditingId(null);
      setEditText("");
      await handleRefresh();
    } catch (err) {
      console.error("Edit failed:", err.response?.data || err.message);
    }
  };


  const handleDelete = async (reviewId) => {
    try {
      const ok = window.confirm("Delete this review?");
      if (!ok) return;
      await restaurantService.deleteReview(id, reviewId);
      await handleRefresh();
    } catch (err) {
      console.error("Delete failed:", err.response?.data || err.message);
    }
  };

  if (!restaurant) return <p>Loading...</p>;

  return (
    <main className="min-h-screen bg-white text-gray-900 pt-16">
      <h1>{restaurant.name}</h1>
      <p>{restaurant.description}</p>
      <p><strong>Location:</strong> {restaurant.location}</p>
      <p><strong>Cuisine:</strong> {restaurant.cuisine}</p>

      <h3><strong>Opening Hours</strong></h3>
      <ul>
        {restaurant.openingHours?.map((oh, index) => (
          <li key={index}>
            {oh.day}: {oh.open} - {oh.closed}
          </li>
        ))}
      </ul>

      <h3><strong>Reviews</strong></h3>
      <ul>
        {restaurant.reviews?.map((review) => (
          <li key={review._id}>
            {editingId === review._id ? (
             
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  saveEdit(review._id);
                }}
              >
                <textarea
                  rows="2"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  required
                />
                <button className="border border-white-400 text-blue-700 px-3 py-1 rounded hover: bg-red-100" type="submit">Save</button>
                <button className="border border-white-400 text-blue-700 px-3 py-1 rounded hover: bg-red-100" type="button" onClick={cancelEdit}>Cancel</button>
              </form>
            ) : (
             
              <>
               
              {review.reviewer?.username || review.user} {" "}
                 ⭐
                {review.rating} — {review.text} 
               

              </>
            )}
          </li>
        ))}
      </ul>

    
      <ReviewForm onAdded={handleRefresh} />
    </main>
  );
};

export default RestaurantDetails;
