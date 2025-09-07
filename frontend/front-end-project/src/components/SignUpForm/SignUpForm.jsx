import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { signUp } from '../../services/authService';
import { UserContext } from '../../contexts/UserContexts';

const SignUpForm = () => {
  const navigate = useNavigate();
const { setUser } = useContext(UserContext);
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    passwordConf: '',
  });

  const { username, password, passwordConf } = formData;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newUser = await signUp(formData);
      console.log("newUser", newUser)
      setUser(newUser);
      navigate('/');
    } catch (error) {
      console.log(error.message)
    }
  
  }
  const isFormInvalid = () => {
    return !(username && password && password === passwordConf);
  };

  return (
    <main className='min-h-screen bg-white text-gray-900'>
      <h1>Sign Up</h1>
      <p>{message}</p>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor='username'>Username:</label>
          <input
            type='text'
            id='name'
            value={username}
            name='username'
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor='password'>Password:</label>
          <input
            type='password'
            id='password'
            value={password}
            name='password'
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor='confirm'>Confirm Password:</label>
          <input
            type='password'
            id='confirm'
            value={passwordConf}
            name='passwordConf'
            onChange={handleChange}
            required
          />
        </div>
        <div className='flex items-center justify-center gap-4 mt-4'>
          <button className='border border-white-400 text-blue-700 px-3 py-1 rounded hover: bg-red-100' disabled={isFormInvalid()}>Sign Up</button>
          <button className='border border-white-400 text-blue-700 px-3 py-1 rounded hover: bg-red-100' onClick={() => navigate('/')}>Cancel</button>
        </div>
      </form>
    </main>
  );
};


export default SignUpForm;
