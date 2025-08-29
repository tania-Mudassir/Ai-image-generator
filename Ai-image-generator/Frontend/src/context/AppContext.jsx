import { createContext, useEffect } from "react";
import { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
export const AppContext = createContext()
import { useNavigate } from "react-router-dom";
const AppContextProvider = (props)=>{
        const [user, setUser] = useState (null);

const [showLogin, setShowLogin] = useState (null);
const [token, setToken] = useState(localStorage.getItem('token'))

const navigate = useNavigate()
const [credit, setCredit] = useState(false)

const  backendUrl = import.meta.env.VITE_BACKEND_URL 


const loadCreditsData = async () => {
  
   try {
  
    const token = localStorage.getItem("token"); 
      console.log("Calling credits API with token:", token);
    const res = await axios.post(
      `${backendUrl}/api/user/credits`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`, 
        },
      }
    );
    setCredit(res.data.credits); 
  } catch (error) {
    console.error("Failed to load credits", error);
  }
};

//  const generateImage = async (prompt) => {
//     try {
//       const { data } = await axios.post(
//         backendUrl + "/api/image/generate-image",
//         { prompt },
//         { headers: { Authorization: `Bearer ${token}` } }

//       );

//       if (data.success) {
//         loadCreditsData();
//         return data.resultImage;
//       } else {
//         toast.error(data.message);
//         loadCreditsData();
//         if (data.creditBalance === 0) {
//           navigate("/buy");
//         }
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

const generateImage = async (prompt) => {
  try {
    const token = localStorage.getItem("token"); // make sure it's fresh
    const { data } = await axios.post(
      `${backendUrl}/api/image/generate-image`,
      { prompt },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (data.success) {
      loadCreditsData();
      return data.resultImage;
    } else {
      toast.error(data.message);
      loadCreditsData();
      if (data.creditBalance === 0) {
        navigate("/buy");
      }
    }
  } catch (error) {
    toast.error(error.response?.data?.message || error.message);
  }
};


const logout = () =>{
    localStorage.removeItem('token')
    setToken('')
    setUser(null)

}

useEffect(()=>{
    if(token){
        loadCreditsData()
    }
},[token])

        const value = {
            user, setUser, showLogin, setShowLogin, backendUrl, token, setToken,credit, setCredit,loadCreditsData, logout, generateImage
        }
        return(
            <AppContext.Provider value={value}>
                {props.children}

            </AppContext.Provider>
        )
}
export default AppContextProvider