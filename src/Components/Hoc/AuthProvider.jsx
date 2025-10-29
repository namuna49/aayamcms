// import React, { useState } from "react";
// import axios from "axios";
// import { AuthContext } from "../../context/AuthContext";

// export const AuthProvider = ({ children }) => {
//   const [token, setToken] = useState(localStorage.getItem("token") || null);

//   const login = async (email, password) => {
//     try {
//       const response = await axios.post(
//         "https://sitebackend.aayamglobal.com/auth/login",
//         {
//           email,
//           password,
//         },
//         {
//           headers: {
//             "Content-Type": "application/json",
//           },
//         }
//       );
//       const accessToken = response.data.access_token;
//       setToken(accessToken);
//       localStorage.setItem("token", accessToken);
//       return true;
//     } catch (err) {
//       console.error(err);
//       return false;
//     }
//   };

//   const logout = () => {
//     setToken(null);
//     localStorage.removeItem("token");
//   };

//   return (
//     <AuthContext.Provider value={{ token, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };
