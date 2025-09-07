import { useParams } from "react-router-dom";
import restaurantService from "../../services/restaurantService";

const ReviewForm = ({ onAdded }) => {
  const { id } = useParams();
const handlesubmit = async (e) => {
  e.preventDefault();
  const form = e.currentTarget;              
  const formData = new FormData(form);
  console.log('restaurantId =', id);
  console.log('rating =', formData.get('rating'), 'text =', formData.get('text'));

  await restaurantService.addReview(id, {
    rating: +formData.get("rating"),
    text: (formData.get("text") || "").toString().trim(),
  });

  form.reset();                              
  onAdded && onAdded();
};

  return (
    <form onSubmit={handlesubmit}>
      <input name="rating" type="number" min="1" max="5" placeholder="Rating 1–5" required />
      <textarea name="text" rows="2" placeholder="Say something…" required />
      <button className="border border-white-400 text-blue-700 px-3 py-1 rounded hover: bg-red-100" type="submit">Submit</button>
    </form>
  );
}


export default ReviewForm;
