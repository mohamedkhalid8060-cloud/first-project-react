import React from "react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-vh-100 d-flex justify-content-center align-items-center"
      style={{ backgroundColor: "#1ABC9C" }}
    >
      <div className="container">
        {/* Title */}
        <div className="text-center mb-5">
          <h2 className="display-6 fw-bold text-white">CONTACT SECTION</h2>
          <div className="d-flex justify-content-center align-items-center mt-3 mb-3">
            <div className="flex-grow-1 border-top border-white me-2"></div>
            <i className="fa-solid fa-star text-white fs-4"></i>
            <div className="flex-grow-1 border-top border-white ms-2"></div>
          </div>
        </div>

        {/* Form */}
        <div className="mx-auto" style={{ maxWidth: "400px" }}>
          <form>
            {/* User Name */}
            <div className="form-floating mb-4">
              <input
                type="text"
                className="form-control"
                id="uName"
                placeholder="User Name"
              />
              <label htmlFor="uName">User Name</label>
            </div>

            {/* User Age */}
            <div className="form-floating mb-4">
              <input
                type="number"
                className="form-control"
                id="uAge"
                placeholder="User Age"
              />
              <label htmlFor="uAge">User Age</label>
            </div>

            {/* User Email */}
            <div className="form-floating mb-4">
              <input
                type="email"
                className="form-control"
                id="uEmail"
                placeholder="User Email"
              />
              <label htmlFor="uEmail">User Email</label>
            </div>

            {/* User Password */}
            <div className="form-floating mb-4">
              <input
                type="password"
                className="form-control"
                id="uPass"
                placeholder="User Password"
              />
              <label htmlFor="uPass">User Password</label>
            </div>

            <button className="btn btn-outline-light w-100 py-2 mt-3">
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}