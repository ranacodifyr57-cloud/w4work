import hero from '../../assets/images/hero.jpg';
import './Hero.css';
import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

function Hero() {

  const navigate = useNavigate();
  const goToService = () => {
    navigate("/services")
  }

  const goToApply = () => {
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
        <Button
          onClick={goToApply}
          variant="dark"
          size="lg"
          className="rounded-pill px-5 py-3 m-3"
        >
          Apply Now
        </Button>

        <Button
          onClick={goToService}
          variant="outline-light"
          size="lg"
          className="rounded-pill px-5 py-3 m-2"
        >
          Services
        </Button>
      </div>
    </div>
  );
}

export default Hero;
