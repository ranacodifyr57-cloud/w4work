import Bottom from "../Bottom/Bottom"
import Champion from "../Champion/Champion"
import CtaSection from "../CTA/CtaSection"
import StatesSection from "../States/StatesSection"
import flagImg from "../../assets/images/flag.jpg";
import './About.css'

function About() {
  return (
    <>
    <div
  className="about-section"
  style={{
    backgroundImage: `url(${flagImg})`,
    backgroundSize: "cover",     
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    width: "100%",                
    height: "400px",             
  }}
>
  <div className="about-content mx-5 text-white d-flex flex-column justify-content-center" style={{ height: "400px"}}>
<h1>About Us</h1>
    <div className="d-flex">
      <p className="m-3">Home</p>
      <p className="m-3">Contact Us</p>
    </div>
    </div>
  </div>
  <div className="container my-5">
  <div className="row align-items-center">
    
    {/* LEFT CONTENT */}
    <div className="col-lg-5">
      <h2 className="fw-bold mb-4">WHY ‘WORK’</h2>
      <p className="text-muted">
        IT SHOULD BE NO SURPRISE THAT SERVING CLIENTS IS OUR CORE MISSION, 
        SO IS THE QUALITY OF OUR BUSINESS. WE BELIEVE WE’RE CREATING A PLACE 
        WHERE TALENTED PEOPLE WANT TO WORK. OUR TEAM MEMBERS ARE WELL-TRAINED 
        AND CAPABLE OF SERVING OUR CLIENT’S BUSINESS AND WE TAKE PRIDE IN 
        EXCEEDING THEIR EXPECTATIONS.
      </p>

      <button className="btn btn-dark rounded-pill px-4 py-2 mt-3">
        Discover More
      </button>
    </div>

    {/* RIGHT CARDS */}
    <div className="col-lg-7">
      
      <div className="info-card mb-4">
        <div className="icon-circle"></div>
        <div>
          <h5 className="fw-bold">Cost Savings</h5>
          <p className="text-muted mb-0">
            WE BELIEVE IN PROVIDING COST-EFFECTIVE SOLUTIONS WITH NO COMPROMISE ON QUALITY.
          </p>
        </div>
      </div>

      <div className="info-card mb-4">
        <div className="icon-circle"></div>
        <div>
          <h5 className="fw-bold">Customer Satisfaction</h5>
          <p className="text-muted mb-0">
            THE SATISFACTION OF OUR CLIENTS IS OUR UTMOST PRIORITY AND THIS TRULY IS THE BASIS OF OUR SUCCESS.
          </p>
        </div>
      </div>

      <div className="info-card">
        <div className="icon-circle"></div>
        <div>
          <h5 className="fw-bold">Increase in Sales</h5>
          <p className="text-muted mb-0">
            OUR EXPERTS AT WORK APPLY TESTED MARKET STRATEGIES TAILORED TO YOUR BUSINESS TO BRING MORE REVENUE.
          </p>
        </div>
      </div>

    </div>
  </div>
</div>
      <Champion />
     <StatesSection />
     <Bottom />
     <CtaSection />
    </>
  )
}
export default About;
