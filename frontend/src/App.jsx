import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from "./pages/home/HomePage";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Profile from "./pages/auth/Profile";
import Formateurs from "./pages/admin/Formateurs";
import Etablissements from "./pages/admin/Etablissements";

const App = () => {

return (
  <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/profile" element={<Profile/>}/>
          <Route path="/admin/gestion-formateurs" element={<Formateurs/>}/>
          <Route path="/admin/gestion-etablissements" element={<Etablissements/>}/>
        </Routes>
      </BrowserRouter>
   </>
  )
};

export default App
