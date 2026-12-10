import { useState, useRef, useEffect, useContext, useReducer } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import AuthContext from "../context/authProvider";
import useLogout from "../hooks/useLogout";
import multiLinks from "./multiLinks";
import initialState from "../store";
import reducer from "../reducer";

const Navbar = () => {
  const { auth } = useContext(AuthContext);
  const [state, dispatch] = useReducer(reducer, initialState);
  const location = useLocation();
  const logout = useLogout();
  console.log(auth);
  const path = location.pathname


  return (
    <div className="navbar"
    style={{
      height: path == "/login" || path == "/" || path == "/edit-item" || path == "/user-select" || path == "/create-item" || path == "/user-settings" ? "3rem"  : "6rem"
    }}
    >
      {auth.accessToken && location.pathname !== "/login" ? (
        multiLinks.map((link, i) => {
          
          const { id, name, path } = link;
          return (
            <div className="paths" key={id} style={{ textDecoration: path === location.pathname ? "underline" : "none" }}>
              <Link to={path} className="lining">
                {name}
              </Link>
            </div>
          );
        })
      ) : (
        <div>
          <span>Retail</span>
          <span style={{ color: "limegreen" }}>Daily</span>
        </div>
      )}

      {auth.user && location.pathname !== "/login" && (
        <Link to="/login" className="lining" onClick={logout}>
          logout
        </Link>
      )}
    </div>
  );
};

export default Navbar;
