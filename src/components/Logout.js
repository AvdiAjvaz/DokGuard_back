import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from "./AuthContext"; // Importo AuthContext
import Cookies from "js-cookie"; // Importo Cookies

const Logout = () => {
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext); // Merr funksionin logout nga context

  useEffect(() => {
    logout(); // Bëj logout nga context
    Cookies.remove("user_id");
    navigate("/"); // Ridrejto te faqja e login
  }, [logout, navigate]);

  return null;
};

export default Logout;
