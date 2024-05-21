import React, { useState } from 'react';

const Profile = () => {
    const [user, setUser] = useState({
        fullName: '',
        email: '',
        role: '',
        photo: 'img_pro/1.png'
    });
    const [showModal, setShowModal] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setUser({ ...user, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
       
        setShowModal(false);
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white shadow-md rounded-lg">
                <div className="flex justify-center mt-6">
                    <img 
                        src={user.photo} 
                        alt="Profile" 
                        className="drop-shadow-lg border-4 border-black rounded-full object-cover h-28 w-28" 
                    />
                </div>
                <div className="text-center mt-4 mb-6">
                    <h2 className="text-2xl font-semibold text-gray-800">{user.fullName}</h2>
                    <p className="text-sm text-gray-600">{user.email}</p>
                    <p className="text-sm text-gray-600">{user.role}</p>
                </div>
                <div className="flex justify-center mb-4">
                    <button onClick={() => setShowModal(true)} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        Modifier
                    </button>
                </div>
            </div>

            {showModal && (
                <div className="fixed z-10 inset-0 overflow-y-auto flex items-center justify-center">
                    <div className="bg-black bg-opacity-50 absolute inset-0"></div>

                    <div className="relative bg-white w-96 p-6 rounded-lg">
                        <form onSubmit={handleSubmit}>
                            <h2 className="text-xl font-semibold mb-4">Modifier les informations</h2>
                            <div className="mb-4">
                                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name:</label>
                                <input 
                                    type="text" 
                                    id="fullName" 
                                    name="fullName"
                                    value={user.fullName} 
                                    onChange={handleInputChange} 
                                    className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                />
                            </div>
                            <div className="mb-4">
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email:</label>
                                <input 
                                    type="email" 
                                    id="email" 
                                    name="email"
                                    value={user.email} 
                                    onChange={handleInputChange} 
                                    className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                />
                            </div>
                            <div className="mb-4">
                                <label htmlFor="role" className="block text-sm font-medium text-gray-700">Role:</label>
                                <input 
                                    type="text" 
                                    id="role" 
                                    name="role"
                                    value={user.role} 
                                    onChange={handleInputChange} 
                                    className="mt-1 p-2 block w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                />
                            </div>
                            <div className="flex justify-end">
                                <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                                    Sauvegarder
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Profile;
