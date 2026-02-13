import React, { useEffect, useState } from "react";
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import "./App.css";
import Home from "./pages/Home"

function App() {
  
  // Animated counters
  const [oilReports, setOilReports] = useState(0);
  const [waterReports, setWaterReports] = useState(0);
  const [wasteReports, setWasteReports] = useState(0);
  const [floodReports, setFloodReports] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });

    // Animate stats counters
    const interval = setInterval(() => {
      setOilReports(prev => (prev < 12 ? prev + 1 : prev));
      setWaterReports(prev => (prev < 8 ? prev + 1 : prev));
      setWasteReports(prev => (prev < 5 ? prev + 1 : prev));
      setFloodReports(prev => (prev < 3 ? prev + 1 : prev));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="hero-section d-flex align-items-center justify-content-center">
        <div className="text-center hero-text">
          <h1 className="display-3 fw-bold text-shadow hero-title" data-aos="fade-down">
            Environmental Protection
          </h1>
          <p className="lead mb-4 text-shadow hero-subtitle" data-aos="fade-up">
            Report oil leaks, water pollution, floods, erosion, and waste in real-time.
          </p>
          <div data-aos="zoom-in" data-aos-delay="200">
            <a href="/report" className="btn btn-success btn-lg me-3 hero-btn">Report Hazard</a>
            <a href="/map" className="btn btn-outline-light btn-lg hero-btn">View Map</a>
          </div>

          {/* Floating icons */}
          <div className="floating-icons">
            <img src="https://img.icons8.com/color/48/gas.png" alt="oil" className="float-icon icon1"/>
            <img src="https://img.icons8.com/color/48/water.png" alt="water" className="float-icon icon2"/>
            <img src="https://img.icons8.com/color/48/leaf.png" alt="leaf" className="float-icon icon3"/>
          </div>
        </div>
      </section>

      {/* Why This Matters */}
      <section  className="container py-5" data-aos="fade-up">
        <h2 className="text-center mb-7">Why This Platform Matters</h2>
        <p className="lead text-center mb-5">
          Nigeria is a hub for oil and gas production. Environmental hazards such as oil spills, water pollution, waste dumping, and flooding pose serious risks.
          This platform empowers residents and authorities to report hazards, track them on the map, and respond quickly to protect the community and environment.
        </p>
      </section>

      {/* Hazard Cards */}
      <section className="container py-5" data-aos="fade-up">
        <h2 className="text-center mb-4">Reportable Hazards</h2>
        <div className="row text-center">
          {[
            { title: "Oil / Gas Leaks", img: "https://img.icons8.com/color/96/gas.png", desc: "Report oil or gas leaks to prevent environmental damage." },
            { title: "Water Pollution", img: "https://img.icons8.com/color/96/water.png", desc: "Report dirty water, strange smells, or visible contamination." },
            { title: "Flooding", img: "https://img.icons8.com/color/96/cancel.png", desc: "Report floods and overflowing rivers to keep the community safe." },
            { title: "Erosion", img: "https://img.icons8.com/color/96/landslide.png", desc: "Report soil erosion and land degradation in your area." },
            { title: "Illegal Waste Dumping", img: "https://img.icons8.com/color/96/trash.png", desc: "Report trash dumping and overflowing bins." },
            { title: "General Hazards", img: "https://img.icons8.com/color/96/warning-shield.png", desc: "Report any other environmental hazards you notice." }
          ].map((hazard, index) => (
            <div className="col-md-4 mb-4" key={index} data-aos="fade-up" data-aos-delay={index*100}>
              <div className="card shadow hover-card p-3 h-100" title={hazard.desc}>
                <img src={hazard.img} alt={hazard.title} className="mb-3 mx-auto"/>
                <h5>{hazard.title}</h5>
                <p>{hazard.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="container py-5 bg-light rounded shadow" data-aos="fade-up">
        <h2 className="text-center mb-4">Current Hazard Reports</h2>
        <div className="row text-center">
          {[
            { label: "Oil Leaks", value : oilReports, color: "text-danger", icon: "https://img.icons8.com/color/48/gas.png" },
            { label: "Water Pollution", value: waterReports, color: "text-primary", icon: "https://img.icons8.com/color/48/water.png" },
            { label: "Waste Dumping", value: wasteReports, color: "text-warning", icon: "https://img.icons8.com/color/48/trash.png" },
            { label: "Erosion Reports", value: floodReports, color: "text-info", icon: "https://img.icons8.com/color/48/landslide.png" }
          ].map((stat, index) => (
            <div className="col-md-3 mb-3" key={index} data-aos="fade-up" data-aos-delay={index*100}>
              <div className="card p-4 h-100 hover-card shadow">
                <img src={stat.icon} alt={stat.label} className="mb-2" />
                <h5>{stat.label}</h5>
                <p className={`display-6 ${stat.color}`}>{stat.value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Map Section */}
      <section className="container py-5" data-aos="fade-up">
        <h2 className="text-center mb-4">Interactive Map Preview</h2>
        <div className="map-preview shadow rounded">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.872119793109!2d7.2396!3d4.4362!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x106abc0c3b92e2e9%3A0x7e8b5b3d8c0e2f7f!2sBonny%20Island%2C%20Rivers%2C%20Nigeria!5e0!3m2!1sen!2sng!4v1610000000000"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>

      {/* Community Awareness */}
      <section className="container py-5" data-aos="fade-up">
        <h2 className="text-center mb-4">Community Awareness</h2>
        <div className="row text-center">
          {[
            { title: "Clean Water Tips", desc: "Learn safe water practices for your home and community." },
            { title: "Waste Management", desc: "How to dispose waste properly and prevent pollution." },
            { title: "Emergency Guidance", desc: "Steps to stay safe during floods or spills." },
          ].map((tip, index) => (
            <div className="col-md-4 mb-3" key={index} data-aos="fade-up" data-aos-delay={index*100}>
              <div className="card shadow p-4 h-100 hover-card">
                <h5>{tip.title}</h5>
                <p>{tip.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-white text-center py-5 cta-section" data-aos="fade-up">
        <h2 className="mb-3">Join the Community</h2>
        <p className="mb-4">Report hazards and help protect Bonny Island’s environment today!</p>
        <a href="/report" className="btn btn-light btn-lg hero-btn me-3">Report Hazard</a>
        <a href="/map" className="btn btn-outline-light btn-lg hero-btn">View Map</a>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
