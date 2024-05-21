import { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [Message, setMessage] = useState();


  const handleLogin = async (e) => {
    e.preventDefault()
    const userData = {
      email: email,
      password: password
    };
    try {
      const response = await axios.post('http://127.0.0.1:9000/api/auth/login', userData);

      if (response.data.token) {
        const user =response.data
        console.log(user);
        localStorage.setItem('sessionToken', [response.data.token,response.data.user.roles_id]);
        alert("success")
        // window.location.replace(`http://localhost:5173/admin/liste-des-stagiaires`);
      } else {
          setMessage(response.data.message);
          console.log(response.data.message);
      }
    } catch (error) {
        console.error('Error fetching data:', error);
        setMessage("Login failed. Please try again.");
    }
  }

  return (
    <section id='auth' className="flex h-screen justify-center gap-10 items-center font-poppins">

      <div className="w-1/2 h-[565px] bg-white rounded-xl shadow-sm">

        <div className='flex flex-col justify-center items-center h-full w-full'>
          <div className="head text-center">
            <h1 className="text-[40px] text-center font-extrabold mb-1">Welcome back</h1>
            <p className="font-normal text-gray-500">Welcome back! Please enter your details.</p>
          </div>
          {Message ? (
                <p className="bg-red-500 text-white my-3 p-3">
                    {Message}
                </p>
            ) : null}
          <div className="form mt-5 w-3/4">
            <form onSubmit={(e) => handleLogin(e)} >
              <div className="email flex flex-col mb-8">
                <label htmlFor="email" className="text-[#6B778C] mb-1 ml-4 font-medium">Email</label>
                <input type="email" name="email" className="border border-[#C4C4C4] text-gray-600 py-2 px-4 rounded-lg outline-none" placeholder="Enter your email" onChange={e => setEmail(e.target.value)} />
              </div>
              <div className="password flex flex-col mb-8">
                <label htmlFor="password" className="text-[#6B778C] mb-1 ml-4 font-medium">Password</label>
                <input type="password" name="password" className="border border-[#C4C4C4] text-gray-600 py-2 px-4 rounded-lg outline-none" placeholder="Enter your password" onChange={e => setPassword(e.target.value)} />
                <p className='text-center mt-4 font-medium'> <Link to={'/forget'} className='underline text-gray-500'>Mot de passe oublié ?</Link></p>
              </div>
              <button type="submit" className="w-full py-2 bg-[#204AC0] text-white rounded-xl font-medium">Login</button>
              <p className='text-center mt-4 font-medium'>Don't have an account? <Link to={'/register'} className='underline text-gray-500'>Sign up!</Link></p>
            </form>
          </div>
        </div>
      </div>

    </section>
  )
};

export default Login
