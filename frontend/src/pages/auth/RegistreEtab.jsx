import { useState } from "react";
import { Link } from 'react-router-dom';
import { IoMdCheckmark } from "react-icons/io";
import { FaXmark } from "react-icons/fa6";

const RegisterEtb = () => {
  const [nom, setNom] = useState('')
  const [adresse, setadresse] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [Confirpassword, setConfirPassword] = useState('')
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

  const handleRegister = async (e) => {
    e.preventDefault()
    // 
  }
  return (
    <div>
      <section className="flex h-screen  grid-cols-2 justify-center gap-10 items-center font-poppins">
        <div className="w-1/2 h-full">
          {Message ? (
            <p className="bg-red-500 text-white mb-3 p-3">
              {Message}
            </p>
          ) : null}


          <div className="flex flex-col justify-center items-center h-full w-full">
            <div className="head text-center">
              <h1 className="text-[40px] text-center font-extrabold mb-1">Create an account</h1>
              <p className="font-normal text-gray-500">Already have an ccount? <Link to={'/login'} className='underline'>Log in</Link> </p>
            </div>
            <div className="form mt-5 w-3/4">
              <form className='grid grid-cols-2 gap-10' onSubmit={(e) => handleRegister(e)}>
                <div className="username flex flex-col mb-8">
                  <label htmlFor="username" className="text-[#6B778C] mb-1 ml-4 font-medium" >Nom</label>
                  <input type="text" name="username" className="border border-[#C4C4C4] text-gray-600 py-2 px-4 rounded-lg outline-none" placeholder="Raison social" onChange={(e) => setRasion(e.target.value)} />
                </div>
                <div className="username flex flex-col mb-8">
                  <label htmlFor="username" className="text-[#6B778C] mb-1 ml-4 font-medium" >Adresse</label>
                  <input type="text" name="username" className="border border-[#C4C4C4] text-gray-600 py-2 px-4 rounded-lg outline-none" placeholder="Représentant" onChange={(e) => setRepre(e.target.value)} />
                </div>
                <div className="username flex flex-col mb-8">
                  <label htmlFor="username" className="text-[#6B778C] mb-1 ml-4 font-medium" >Ville</label>
                  <input type="text" name="username" className="border border-[#C4C4C4] text-gray-600 py-2 px-4 rounded-lg outline-none" placeholder="Exemple : https://isgi.ma"  />
                </div>
                <div className="username flex flex-col mb-8">
                  <label htmlFor="username" className="text-[#6B778C] mb-1 ml-4 font-medium" >Telephone</label>
                  <input type="text" name="username" className="border border-[#C4C4C4] text-gray-600 py-2 px-4 rounded-lg outline-none" placeholder="Enter your username" onChange={(e) => setUsername(e.target.value)} />
                </div>
                <div className="email flex flex-col mb-8">
                  <label htmlFor="email" className="text-[#6B778C] mb-1 ml-4 font-medium">Status</label>
                  <input type="email" name="email" className="border border-[#C4C4C4] text-gray-600 py-2 px-4 rounded-lg outline-none" placeholder="Enter your email" onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="username flex flex-col mb-8">
                  <label htmlFor="username" className="text-[#6B778C] mb-1 ml-4 font-medium" >Email</label>
                  <input type="text" name="username" className="border border-[#C4C4C4] text-gray-600 py-2 px-4 rounded-lg outline-none" placeholder="ICE"  />
                </div>
                <div className="email flex flex-col mb-8">
                  <label htmlFor="password" className="text-[#6B778C] mb-1 ml-4 font-medium">Password</label>
                  <input type="password" name="password" className="border border-[#C4C4C4] text-gray-600 py-2 px-4 rounded-lg outline-none" placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} />
                  <div className='flex items-center gap-2'>
                      <span className={`check  rounded-full ${getColor(isEightOrMoreCharacters)}`}>
                        {isEightOrMoreCharacters ? <IoMdCheckmark /> : <FaXmark />}
                      </span>
                      <p className={`text-sm ${isEightOrMoreCharacters ? 'text-[#00BAAF]' : 'text-red-400'}`}>Use 8 or more characters</p>
                    </div>
                    <div className='flex items-center gap-2'>
                      <span className={`check  rounded-full ${getColor(hasUppercaseAndLowercase)}`}>
                        {hasUppercaseAndLowercase ? <IoMdCheckmark /> : <FaXmark />}
                      </span>
                      <p className={`text-sm ${hasUppercaseAndLowercase ? 'text-[#00BAAF]' : 'text-red-400'}`}>One Uppercase and lowercase character</p>
                    </div>
                    <div className='flex items-center gap-2'>
                      <span className={`check  rounded-full ${getColor(hasSpecialCharacter)}`}>
                        {hasSpecialCharacter ? <IoMdCheckmark /> : <FaXmark />}
                      </span>
                      <p className={`text-sm ${hasSpecialCharacter ? 'text-[#00BAAF]' : 'text-red-400'}`}>One special character</p>
                    </div>
                    <div className='flex items-center gap-2'>
                      <span className={`check  rounded-full ${getColor(hasNumber)}`}>
                        {hasNumber ? <IoMdCheckmark /> : <FaXmark />}
                      </span>
                      <p className={`text-sm ${hasNumber ? 'text-[#00BAAF]' : 'text-red-400'}`}>One number</p>
                    </div>
                </div>

                
                <div className="password flex flex-col mb-8">

                  <label htmlFor="password" className="text-[#6B778C] mb-1 ml-4 font-medium">Confirm Password</label>
                  <input type="password" name="password" className="border border-[#C4C4C4] text-gray-600 py-2 px-4 rounded-lg outline-none" placeholder="Confirm password" value={Confirpassword} onChange={e => setConfirPassword(e.target.value)} /><div className="passwordConf flex flex-wrap gap-3 mt-3">
                    
                  </div>
                </div>

                <button onClick={isModalOpen ? handleCloseModal : handleOpenModal} className="w-full py-2 bg-[#204AC0] text-white rounded-xl font-medium">Create an account</button>
              </form>
            </div>
          </div>
        </div>

      </section>
    </div>
  )
};

export default RegisterEtb
