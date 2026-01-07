// import Snowfall from "react-snowfall";
import flower from "../assets/flower.png";
import { Snowfall } from "@namnguyenthanhwork/react-snowfall-effect";
import BgFinger from "../assets/image1.png";
import finger from "../assets/finger1.png";
import { useContext, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/ContextAuth";
const Auth = () => {
  const {isHover , setHover} = useContext(AuthContext);
  const timerRef = useRef(null);
  const navigate = useNavigate();
  const handleMouseEnter = () => {
    timerRef.current = setTimeout(() => {
      navigate("/list");
      setHover(true);
    }, 3000);
  };
  const handleMouseLeave = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };
  return (
      <div className="bg-auth bg-black position-absolute top-0" style={{height : "100vh", width : "100vw"}}>
      <Snowfall snowflakeCount={100} images={[flower]} />
      <div className="container text-center">
        <h1 className="title text-center my-5 fw-bold text-white">
          បញ្ជីចំណងដៃអាពាហ៍ពិពាហ៍
        </h1>
        <div
          className="imgFingerNbg d-flex justify-content-center align-items-center"
          style={{ height: "60vh" }}
        >
          <div
            className="d-flex justify-content-center align-items-center controllFinger"
            style={{ height: "130px", width: "120px" }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <img
              src={BgFinger}
              height={"250px"}
              className="mt-2 bg-finger"
              alt=""
            />
            <img
              src={finger}
              height={"219px"}
              className="position-absolute finger"
              style={{ marginBottom: "6px", marginLeft: "1px" }}
              alt=""
            />
          </div>
        </div>
        <h2 className="footer text-warning fw-bold">ស្កេនដើម្បីបើក</h2>
      </div>
    </div>
  );
};

export default Auth;
