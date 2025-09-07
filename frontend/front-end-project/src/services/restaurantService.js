import axios from 'axios'
const BASE_URL = `${import.meta.env.VITE_BACK_END_SERVER_URL}/restaurant`;

const index = async () => {
  try {
    const res = await axios.get(BASE_URL, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });

    return res.data;
  } catch (error) {
    console.log(error);
  }
};
const show = async (id) => {
  try {
    const res = await axios.get(`${BASE_URL}/${id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    return res.data;
  } catch (error) {
    console.log(error);
  }
};
const addReview = async (id, payload) => {
  try {
      console.log('POST →', `${BASE_URL}/${id}/reviews`);
    console.log('payload =', payload);
    console.log('token =', localStorage.getItem('token'));
    const res = await axios.post(`${BASE_URL}/${id}/reviews`, payload, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },

    });

    return res.data; 
  } catch (error) {
    console.log('POST failed →', error.response?.status, error.response?.data || error.message);
    throw error;
  }
}
  const updateReview = async (restaurantId, reviewId, payload) => {
  try {
    const res = await axios.put(
      `${BASE_URL}/${restaurantId}/reviews/${reviewId}`,
      payload,
      { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
    );
    return res.data; 
  } catch (error) {
    console.log(error);
    throw error;
  }
};

const deleteReview = async (restaurantId, reviewId) => {
  try {
    await axios.delete(
      `${BASE_URL}/${restaurantId}/reviews/${reviewId}`,
      { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
    );
  } catch (error) {
    console.log(error);
    throw error;
  }
};


console.log('typeof updateReview:', typeof updateReview); 

export default { index, show, addReview, updateReview, deleteReview };