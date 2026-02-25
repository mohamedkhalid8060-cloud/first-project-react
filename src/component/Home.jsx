import React from "react";
import avatar from "../assets/imgs/avataaars.svg";

export default function Home() {
  return (
    <section
      id="home"
      className="min-vh-100 d-flex justify-content-center align-items-center"
      style={{ backgroundColor: "#1ABC9C" }}
    >
      <div className="container text-center">

        {/* Avatar أكبر */}
        <img
          src={avatar}
          alt="avatar"
          className="rounded-circle mb-4"
          style={{ width: "250px", height: "250px" }}
        />

        {/* Title */}
        <h1 className="text-white display-5 fw-bold mb-3">START FRAMEWORK</h1>

        {/* Star line */}
        <div className="d-flex justify-content-center align-items-center mb-3">
          <div className="flex-grow-1 border-top border-white me-2"></div>
          <i className="fa-solid fa-star text-white fs-4"></i>
          <div className="flex-grow-1 border-top border-white ms-2"></div>
        </div>

        {/* Subtitle */}
        <p className="text-white fs-5 mb-0">
          Graphic Artist - Web Designer - Illustrator
        </p>
      </div>
    </section>
  );
}