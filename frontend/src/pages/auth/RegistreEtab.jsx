import { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
import { IoMdCheckmark } from "react-icons/io";
import { FaXmark } from "react-icons/fa6";
import axios from "axios";
import Swal from 'sweetalert2';

const RegisterEtb = () => {
  const [Regions, setRegions] = useState([])

  const [nom, setNom] = useState('');
  const [adresse, setAdresse] = useState('');
  const [email, setEmail] = useState('');
  const [efp, setEfp] = useState('');
  const [ville, setVille] = useState('');
  const [region, setRegion] = useState('');
  const [status, setStatus] = useState('');
  const [tele, setTele] = useState('');
  const [password, setPassword] = useState('');
  const [Confirpassword, setConfirPassword] = useState('');
  const [Message, setMessage] = useState();
  const [isModalOpen, setIsModalOpen] = useState(false);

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
  const userData = {
    nom: nom,
    email: email,
    password: password,
    nom_efp:efp,
    adresse:adresse,
    ville:ville,
    tel:tele,
    status:status,
    regions_id:region,
  };
  console.log(userData);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response1 = await axios.get(`http://127.0.0.1:9000/api/regions/getRegions`);
        setRegions(response1.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchUsers()
  }, [])
  const handleRegister = async (e) => {
    e.preventDefault();
    const emptyFields = [
      nom,
      adresse,
      email,
      efp,
      ville,
      region,
      status,
      tele,
      password,
      Confirpassword
    ].filter(field => field === '').length > 0;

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
        nom_efp:efp,
        adresse:adresse,
        ville:ville,
        tel:tele,
        status:status,
        regions_id:region,
      };
      console.log(userData);
      try {
        const response = await axios.post('http://127.0.0.1:9000/api/etablissements/signup', userData);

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
          <div className="w-full flex flex-col justify-center items-center">
            <div className="text-center mb-5">
              <h1 className="text-3xl font-extrabold">Create an account</h1>
              <p className="text-gray-500">Already have an account? <Link to={'/login'} className='underline'>Log in</Link></p>
            </div>
            <form className='grid grid-cols-2 gap-4' onSubmit={handleRegister}>
              <div className="flex flex-col mb-4">
                <label htmlFor="nom" className="text-gray-600 mb-1">Nom</label>
                <input type="text" name="nom" className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg bg-white outline-none w-80" placeholder="Nom" onChange={(e) => setNom(e.target.value)} />
              </div>
              <div className="flex flex-col mb-4">
                <label htmlFor="email" className="text-gray-600 mb-1">Email</label>
                <input type="text" name="email" className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg bg-white outline-none w-80" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="flex flex-col mb-4">
                <label htmlFor="ville" className="text-gray-600 mb-1">Ville</label>
                <input type="text" name="ville" className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg bg-white outline-none w-80" placeholder="Ville" onChange={(e) => setVille(e.target.value)} />
              </div>
              <div className="flex flex-col mb-4">
                <label htmlFor="tele" className="text-gray-600 mb-1">Telephone</label>
                <input type="text" name="tele" className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg bg-white outline-none w-80" placeholder="Enter your telephone" onChange={(e) => setTele(e.target.value)} />
              </div>
              <div className="flex flex-col mb-4">
                <label htmlFor="status" className="text-gray-600 mb-1">Status</label>
                <input type="text" name="status" className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg bg-white outline-none w-80" placeholder="Status" onChange={(e) => setStatus(e.target.value)} />
              </div>
              <div className="flex flex-col mb-4">
                <label htmlFor="adresse" className="text-gray-600 mb-1">Adresse</label>
                <input type="text" name="adresse" className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg bg-white outline-none w-80" placeholder="Adresse" onChange={(e) => setAdresse(e.target.value)} />
              </div>
              <div className="flex flex-col mb-4">
                <label htmlFor="region" className="text-gray-600 mb-1">Region</label>
                <select name="" id="" onChange={(e) => setRegion(e.target.value)}>
                  <option disabled selected>select </option>
                  {Regions.map((r,i)=>
                  <option key={i} value={r._id}>
                    {r.nom_region}
                  </option>
                  )}
                </select>
                
              </div>
              <div className="flex flex-col mb-4">
                <label htmlFor="efp" className="text-gray-600 mb-1">EFP</label>
                <input type="text" name="efp" className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg bg-white outline-none w-80" placeholder="Your EFP" onChange={(e) => setEfp(e.target.value)} />
              </div>
              <div className="flex flex-col mb-4">
                <label htmlFor="password" className="text-gray-600 mb-1">Password</label>
                <input type="password" name="password" className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg bg-white outline-none w-80" placeholder="Enter your password" onChange={(e) => setPassword(e.target.value)} />
              </div>
              <div className="flex flex-col mb-4">
                <label htmlFor="Confirpassword" className="text-gray-600 mb-1">Confirm Password</label>
                <input type="password" name="Confirpassword" className="border border-gray-300 text-gray-600 py-2 px-4 rounded-lg bg-white outline-none w-80" placeholder="Confirm password" onChange={(e) => setConfirPassword(e.target.value)} />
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

export default RegisterEtb;
