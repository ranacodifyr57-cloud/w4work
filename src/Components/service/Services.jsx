import React from "react";
import "./Services.css";
import Jumboo from "../Jumboo/Jumboo";
import Quality from "../Quality/Quality";
import Feature from "../Feature/Feature";
import Champion from "../Champion/Champion";
import StatesSection from "../States/StatesSection";
import Bottom from "../Bottom/Bottom";
import CtaSection from "../CTA/CtaSection";
import serviceImg from "../../assets/images/service.jpg";

function Services() {
  return(
    <>
    <div
      className="services-section"
      style={{
        backgroundImage: `url(${serviceImg})`,
        backgroundSize: "cover",     
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        width: "100%",                
        height: "400px",             
      }}
    >
      <div className="services-content mx-5 text-white d-flex flex-column justify-content-center" style={{ height: "400px"}}>
    <h1>Services Us</h1>
        <div className="d-flex">
          <p className="m-3">Home</p>
          <p className="m-3">Contact Us</p>
        </div>
        </div>
      </div>
      <Jumboo />
    <Quality />
      <Feature />
      <Champion />
      <StatesSection />
      <Bottom />
      <CtaSection />
    </>
  )
}

export default Services;

