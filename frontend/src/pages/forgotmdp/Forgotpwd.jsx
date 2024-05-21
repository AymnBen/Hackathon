import { useState } from 'react';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const apiEndpoint = 'https://.com/api/password-reset';

    try {
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setMessage('A password reset link has been sent to your email.');
        setIsError(false);
      } else {
        const errorData = await response.json();
        setMessage(errorData.message || 'Something went wrong. Please try again.');
        setIsError(true);
      }
    } catch (error) {
      setMessage('An error occurred. Please try again later.');
      setIsError(true);
    }
  };

  return (
    <div id='auth' className="flex h-screen justify-center items-center bg-gray-100">
      <div className="w-full max-w-md p-5 bg-white rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold mb-5 text-center">Forgot Password</h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="w-full py-3 bg-blue-600 text-white rounded-lg font-medium">
            Send Reset Link
          </button>
        </form>
        {message && (
          <div className={`mt-4 p-3 rounded-lg ${isError ? 'bg-red-500 text-white' : 'bg-green-500 text-white'}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
