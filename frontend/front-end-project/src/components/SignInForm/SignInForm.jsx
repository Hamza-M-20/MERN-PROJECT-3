import { useState, useContext } from 'react';
import { signIn } from '../../services/authService';
import { UserContext } from '../../contexts/UserContexts';
import { useNavigate } from 'react-router-dom';

const SignInForm = () => {
  const navigate = useNavigate();
 const {setUser} = useContext(UserContext)
  const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const handleChange = (e) => {
    setMessage("");
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const signedInUser = await signIn(formData);
      setUser(signedInUser);
      navigate('/');
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <main className='min-h-screen bg-white text-gray-900'>
      
      <p>{message}</p>
      <form autoComplete='off' onSubmit={handleSubmit}>
        <div>
          <label htmlFor='email'>Username:</label>
          <input
            type='text'
            autoComplete='off'
            id='username'
            value={formData.username}
            name='username'
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor='password'>Password:</label>
          <input
            type='password'
            autoComplete='off'
            id='password'
            value={formData.password}
            name='password'
            onChange={handleChange}
            required
          />
        </div>
        <div className='flex items-center justify-center gap-4 mt-4'>
          <button className='border border-white-400 text-blue-700 px-3 py-1 rounded hover: bg-white-100'>Sign In</button>
          <button className='border border-white-400 text-blue-700 px-3 py-1 rounded hover: bg-white-100' onClick={() => navigate('/')}>Cancel</button>
        </div>
      </form>
    </main>
  );
};


export default SignInForm;
