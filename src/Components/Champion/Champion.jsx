import React from 'react'
import backdrop33 from '../../assets/images/backdrop33.jpg';
import './Champion.css'

function Champion() {
  return (
    <div className="champion-container">
      <img src={backdrop33} alt="Champion" className="champion-img" />
      
      <div className="champion-text">
        <h1>A Culture that Screams Success</h1>
        <p>
          At WORK, our clients are always our top priority.
        </p>
      </div>

    </div>
  )
}

export default Champion
