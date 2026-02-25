import React from "react";

export default function About() {
  return (
    <section
      id="about"
      className="min-vh-100 d-flex justify-content-center align-items-center"
      style={{ backgroundColor: "#1ABC9C", color: "white" }}
    >
      <div className="container px-lg-4 mt-4">

        {/* Title */}
        <div className="text-center">
          <h2 className="display-6 fw-bold">ABOUT COMPONENT</h2>

          {/* Star line */}
          <div className="d-flex justify-content-center align-items-center mt-3 mb-3">
            <div className="flex-grow-1 border-top border-white me-2"></div>
            <i className="fa-solid fa-star text-white fs-4"></i>
            <div className="flex-grow-1 border-top border-white ms-2"></div>
          </div>
        </div>

        {/* Content */}
        <div className="row mt-5">
          <div className="col-md-6 mb-3">
            <p>
              Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
            </p>
          </div>

          <div className="col-md-6 mb-3">
            <p>
              Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}