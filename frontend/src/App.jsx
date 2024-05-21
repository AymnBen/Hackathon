import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from "./pages/home/HomePage";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Profile from "./pages/auth/Profile";
import Formateurs from "./pages/admin/Intervenants";
import Etablissements from "./pages/admin/Etablissements";
import IntervenantForm from "./components/IntervenantLForm";
import IntervenantModal from "./components/ModalIntervenat";
import RegisterEnt from "./pages/auth/RegistreEntr";
import RegisterEtb from "./pages/auth/RegistreEtab";
import Entreprises from "./pages/admin/Entreprises";
import Intervenants from "./pages/admin/Intervenants";
import ForgotPassword from "./pages/forgotmdp/Forgotpwd";
import Themes from "./pages/etablissement/Themes";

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
          <Route path="/admin/gestion-entreprises" element={<Entreprises/>}/>
          <Route path="/admin/gestion-intervenants" element={<Intervenants/>}/>
          <Route path="/entreprise/themes" element={<Themes/>}/>
          <Route path="/RegisterEnt" element={<RegisterEnt/>}/>
          <Route path="/RegisterEtb" element={<RegisterEtb/>}/>
          <Route path="/forget" element={<ForgotPassword/>}/>
          <Route path="/entreprise-form" element={<RegisterEnt/>}/>
          <Route path="/etablissement-form" element={<RegisterEtb/>}/>
          <Route path="/intervenants-form" element={<IntervenantForm/>}/>
        </Routes>
      </BrowserRouter>
   </>
  )
};

export default App
