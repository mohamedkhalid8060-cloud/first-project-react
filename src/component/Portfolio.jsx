import React, { useState } from "react";
import port1 from "../assets/imgs/poert1.png";
import port2 from "../assets/imgs/port2.png";
import port3 from "../assets/imgs/port3.png";
import "./Portfolio.css";

export default function Portfolio() {
    const [preview, setPreview] = useState(null);

    const portfolioItems = [
        { src: port1, alt: "port1" },
        { src: port2, alt: "port2" },
        { src: port3, alt: "port3" },
        { src: port1, alt: "port1" },
        { src: port2, alt: "port2" },
        { src: port3, alt: "port3" },
    ];

    return (
        <section
            id="portfolio"
            className="min-vh-100 d-flex justify-content-center align-items-center"
            style={{ backgroundColor: "#1ABC9C", color: "white", marginTop: "50px" }}
        >
            <div className="container mt-5">

                {/* Title */}
                <div className="text-center mb-5">
                    <h2 className="display-6 fw-bold">PORTFOLIO COMPONENT</h2>
                    <div className="d-flex justify-content-center align-items-center mt-3 mb-3">
                        <div className="flex-grow-1 border-top border-white me-2"></div>
                        <i className="fa-solid fa-star text-white fs-4"></i>
                        <div className="flex-grow-1 border-top border-white ms-2"></div>
                    </div>
                </div>

                {/* Portfolio Grid */}
                <div className="row g-4">
                    {portfolioItems.map((item, idx) => (
                        <div key={idx} className="col-md-6 col-lg-4">
                            <div
                                className="portfolio-card position-relative overflow-hidden rounded-3"
                                onClick={() => setPreview(item.src)}
                            >
                                <img src={item.src} alt={item.alt} className="img-fluid" />
                                <div className="portfolio-overlay d-flex justify-content-center align-items-center">
                                    <i className="fa-solid fa-plus text-white fs-2"></i>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Preview Modal */}
                {preview && (
                    <div
                        className="position-fixed top-0 start-0 w-100 vh-100 d-flex justify-content-center align-items-center"
                        style={{ backgroundColor: "rgba(0,0,0,0.7)", zIndex: 1050 }}
                        onClick={() => setPreview(null)}
                    >
                        <img
                            src={preview}
                            alt="preview"
                            className="img-fluid rounded-3"
                            style={{ maxHeight: "80%" }}
                        />
                    </div>
                )}
            </div>
        </section>
    );
}