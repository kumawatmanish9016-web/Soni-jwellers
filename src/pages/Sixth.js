import React from 'react'
import "../App.css";

export default function Sixth() {
  return (
    <>
    {/* New Arrival Section */}
  <section className="arrival-section">
    <div className="container text-center py-5">
      <h2 className="arrival-title ff-1">New Arrival</h2>
      <p className="arrival-desc ff">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
      </p>
    </div>
  </section>

  {/* Testimonial Section */}
  <section className="testimonial-section">
    <div className="testimonial-bg">
      <div className="container text-center py-5">
        <p className="testimonial-label ff">TESTIMONIAL</p>
        <h2 className="testimonial-title ff-1">What they say about us</h2>
        <p className="testimonial-desc ff">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
        </p>
      </div>
    </div>
  </section>
      
    </>
  )
}
