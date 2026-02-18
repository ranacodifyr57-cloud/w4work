import hero from '../../assets/images/hero.jpg';
import './Hero.css';
import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

function Hero() {

  const navigate = useNavigate();
  const goToService =()=>{
    navigate("/services")
  }

  const goToApply =()=>{
    navigate("/apply")
  }
  return (
    <div 
      className="hero-section"
      style={{ backgroundImage: `url(${hero})` }}
    >
      <div className="hero-content m-5 mt-0">
        <p>Work changing lives</p>
        <h1>Champions at WORK</h1>
        <p>We offer result-driven practices that help our clients grow.</p>
        <Button onClick={goToApply} variant="dark m-2" size="lg">Apply Now</Button>
        <Button onClick={goToService} variant="secondary m-2" size="lg">Services</Button>
      </div>
    </div>
  );
}

export default Hero;
