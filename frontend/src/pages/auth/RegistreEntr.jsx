import { useState } from "react";
import { Link } from 'react-router-dom';
import { IoMdCheckmark } from "react-icons/io";
import { FaXmark } from "react-icons/fa6";
import axios from "axios";
import Swal from 'sweetalert2';

const RegisterEnt = () => {
  const [raison, setRaison] = useState('')
  const [nom, setNom] = useState('')
  const [repr, setRepre] = useState('')
  const [email, setEmail] = useState('')
  const [tele, setTele] = useState('')
  const [site, setSite] = useState('')
  const [tele1, setTele1] = useState('')
  const [tele2, setTele2] = useState('')
  const [password, setPassword] = useState('')
  const [Confirpassword, setConfirPassword] = useState('')
  const [Message, setMessage] = useState();
  const [isModalOpen, setIsModalOpen] = useState(false);

  //todo: 
  const isEightOrMoreCharacters = password.length >= 8;
  const hasUppercaseAndLowercase = /[a-z]/.test(password) && /[A-Z]/.test(password);
  const hasSpecialCharacter = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  const hasNumber = /\d/.test(password);

  const getColor = (condition) => {
    return condition ? 'text-[#00BAAF]' : 'text-red-500';
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const emptyFields = [raison, email,repr,tele, password, Confirpassword].filter(field => field === '').length > 0;

    if (emptyFields) {
      Swal.fire({
        iconColor: "green",
        icon: "error",
        title: "Oops…",
        text: "Please fill in all required fields.",
        confirmButtonColor: "#204AC0"
      });
      return;
    } else if (password !== Confirpassword) {
      Swal.fire({
        iconColor: "red",
        icon: "error",
        title: "Oops…",
        text: "password and confirm password do not match.",
        confirmButtonColor: "#204AC0"
      });
      return;
    } else {
      const userData = {
        nom: nom,
        email: email,
        password: password,
        raison:raison,
        site:site,
        representant:repr,
        telephone1:tele,
        telephone2:tele1,
        telephone3:tele2,
      };
      try {
        const response = await axios.post('http://127.0.0.1:9000/api/entreprise/signup', userData);

        if (response.data.user) {
          window.location.replace(`http://localhost:5173/login`);
        } else {
          setMessage(response.data.message);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        setMessage("Registration failed. Please try again.");
      }
    }
  }

  return (
    <section id="auth" className="flex h-screen justify-center items-center font-poppins bg-gray-100">
      <div className="w-full max-w-5xl h-full p-5">
        {Message ? (
          <p className="bg-red-500 text-white mb-3 p-3">
            {Message}
          </p>
        ) : null}
        <div className="flex flex-col justify-center items-center w-full h-full py-5 bg-white rounded-xl shadow-sm">
          <div className="w-full max-w-4xl">
            <div className="text-center mb-5">
              <h1 className="text-3xl font-extrabold">Create an account</h1>
              <p className="text-gray-500">Already have an account? <Link to={'/login'} className='underline'>Log in</Link></p>
            </div>
            <form className='grid grid-cols-2 gap-4' onSubmit={handleRegister}>
            <div className="flex flex-col mb-4">
                <label htmlFor="Confirpassword" className="text-gray-600 mb-1">Nom</label>
                <input type="text" name="Confirpassword" className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg bg-white outline-none w-80" placeholder="Adresse" value={nom} onChange={e => setNom(e.target.value)} />
              </div>
              <div className="flex flex-col mb-4">
                <label htmlFor="raison" className="text-gray-600 mb-1">Raison social</label>
                <input type="text" name="raison" className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg bg-white outline-none w-80" placeholder="Raison social" onChange={(e) => setRaison(e.target.value)} />
              </div>
              <div className="flex flex-col mb-4">
                <label htmlFor="repr" className="text-gray-600 mb-1">Représentant</label>
                <input type="text" name="repr" className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg bg-white outline-none w-80" placeholder="Représentant" onChange={(e) => setRepre(e.target.value)} />
              </div>
              <div className="flex flex-col mb-4">
                <label htmlFor="siteWeb" className="text-gray-600 mb-1">Site web</label>
                <input type="text" name="siteWeb" className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg bg-white outline-none w-80" placeholder="Exemple : https://isgi.ma" onChange={(e) => setSite(e.target.value)} />
              </div>
              <div className="flex flex-col mb-4">
                <label htmlFor="tele" className="text-gray-600 mb-1">Téléphone 1</label>
                <input type="text" name="tele" className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg bg-white outline-none w-80" placeholder="Téléphone" onChange={(e) => setTele(e.target.value)} required />
              </div>
              <div className="flex flex-col mb-4">
                <label htmlFor="tele1" className="text-gray-600 mb-1">Téléphone 2</label>
                <input type="text" name="tele1" className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg bg-white outline-none w-80" placeholder="Téléphone" onChange={(e) => setTele1(e.target.value)} />
              </div>
              <div className="flex flex-col mb-4">
                <label htmlFor="tele2" className="text-gray-600 mb-1">Téléphone 3</label>
                <input type="text" name="tele2" className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg bg-white outline-none w-80" placeholder="Téléphone" onChange={(e) => setTele2(e.target.value)} />
              </div>
              <div className="flex flex-col mb-4">
                <label htmlFor="email" className="text-gray-600 mb-1">Email</label>
                <input type="email" name="email" className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg bg-white outline-none w-80" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="flex flex-col mb-4">
                <label htmlFor="password" className="text-gray-600 mb-1">Password</label>
                <input type="password" name="password" className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg bg-white outline-none w-80" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
              </div> 
              <div className="flex flex-col mb-4">
                <label htmlFor="Confirpassword" className="text-gray-600 mb-1">Confirm Password</label>
                <input type="password" name="Confirpassword" className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg bg-white outline-none w-80" placeholder="Confirm password" value={Confirpassword} onChange={e => setConfirPassword(e.target.value)} />
              </div>
              
              
              <div className="col-span-2">
                <button onClick={isModalOpen ? handleCloseModal : handleOpenModal} className="w-full py-2 bg-blue-600 text-white rounded-lg font-medium">Create an account</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegisterEnt;
