import React from 'react'
import "../App.css";
import { Link } from 'react-scroll';


export default function Second() {
  return (
    <>

    
     <div className="about-section position-relative py-5 mb-5">
  <div className="container">
    <div className="row align-items-center">
      <div className="col-md-6 mb-4 mb-md-0">
        <p className="text-uppercase ff" style={{ color: "#cfa88f", letterSpacing: "2px", fontWeight: "600" }}>
          Who we are
        </p>
        <h2 className='ff-1' style={{ color: "#7c6652", fontWeight: "700", fontSize: "2.5rem" }}>
          Founded from art inspiration and elegance fashion.
        </h2>
        <p className='ff' style={{ color: "#8d7b6a", fontSize: "1.1rem", marginTop: "24px" }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
        </p>
     
   
  

<div className="d-flex justify-content-center justify-content-md-start">
  <Link
    to="shopSection"       // same as target section’s id or name
    smooth={true}
    duration={100}
    offset={-70}           // optional, adjusts scroll position
    className="shop-btn mt-3 ff text-decoration-none"
  >
    Shop Now!
  </Link>
</div>

        
      </div>
      <div className="col-md-6 position-relative d-flex justify-content-center">
        <img
          src="img/4.jpg"
          alt="Professional Jeweler"
          className="about-img"
        />
        
      </div>
    </div>
  </div>
</div>


      
    </>
  )
}
