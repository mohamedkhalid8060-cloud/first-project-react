import React from "react";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#2C3E50" }} className="text-white text-center pt-5">

      <div className="container py-5">
        <div className="row gy-4">

          {/* Location */}
          <div className="col-md-4">
            <h4 className="fw-bold mb-3">LOCATION</h4>
            <p className="mb-0">2215 John Daniel Drive</p>
            <p>Clark, MO 65243</p>
          </div>

          {/* Social */}
          <div className="col-md-4">
            <h4 className="fw-bold mb-3">AROUND THE WEB</h4>

            <div className="d-flex justify-content-center gap-3">

              <span className="border rounded-circle d-flex justify-content-center align-items-center"
                style={{ width: "40px", height: "40px" }}>
                <i className="fa-brands fa-facebook"></i>
              </span>

              <span className="border rounded-circle d-flex justify-content-center align-items-center"
                style={{ width: "40px", height: "40px" }}>
                <i className="fa-brands fa-x-twitter"></i>
              </span>

              <span className="border rounded-circle d-flex justify-content-center align-items-center"
                style={{ width: "40px", height: "40px" }}>
                <i className="fa-brands fa-linkedin-in"></i>
              </span>

              <span className="border rounded-circle d-flex justify-content-center align-items-center"
                style={{ width: "40px", height: "40px" }}>
                <i className="fa-solid fa-globe"></i>
              </span>

            </div>
          </div>

          {/* About */}
          <div className="col-md-4">
            <h4 className="fw-bold mb-3">ABOUT FREELANCER</h4>
            <p>
              Freelance is a free to use, licensed Bootstrap theme created by Route.
            </p>
          </div>

        </div>
      </div>

      {/* Bottom */}
      <div className="text-center py-3"
        style={{ backgroundColor: "#1A252F" }}>
        <p className="m-0">Copyright © Your Website 2021</p>
      </div>

    </footer>
  );
}