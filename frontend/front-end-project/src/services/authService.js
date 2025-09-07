import axios from 'axios'
console.log("Backend URL:", import.meta.env.VITE_BACK_END_SERVER_URL);
const BASE_URL = `${import.meta.env.VITE_BACK_END_SERVER_URL}/auth`;

const signUp = async(formData) => {
   try {
     const res = await axios.post(`${BASE_URL}/sign-up`, formData)
     if (! res.data) {
        throw new Error("ERROR")
     }
     if (res.data.token) {
      localStorage.setItem('token', res.data.token)
      const payload = JSON.parse(atob(res.data.token.split('.')[1]));
      return { user: payload, token: res.data.token }
     }
     return res.data;
   } catch (error) {
    console.log(error);
    throw new Error(error);
   }
}


const signIn = async (formData) => {
  try {
    const res = await axios.post(`${BASE_URL}/sign-in`, formData)

     if (! res.data) {
        throw new Error("ERROR")
     }
     if (res.data.token) {
      localStorage.setItem('token', res.data.token)
      const payload = JSON.parse(atob(res.data.token.split('.')[1]));
      return { user: payload, token: res.data.token }
     }
     return res.data;
   } catch (error) {
    console.log(error);
    throw new Error(error);
  }
};
export { signUp, signIn }