import React from 'react'
import "../App.css";


export default function Fifth() {
  return (
    <>

    <section className="value-section py-5">
  <div className="container">
    <div className="row align-items-center">
      {/* Left Side */}
      <div className="col-lg-6 col-12 mb-4 mb-lg-0">
        <p className="value-label ff">OUR VALUE</p>
        <h2 className="value-title ff-1">
          Fashion and style in every thing we own.
        </h2>
        <p className="value-desc ff">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
        </p>
        <hr className="value-divider" />
        <div className="row">
          <div className="col-md-6 col-12 mb-3">
            <div className="value-item d-flex align-items-start">
              <span className="value-icon"><i className="fa fa-lightbulb-o"></i></span>
              <div>
                <h5 className="value-item-title ff-1">Knowledge</h5>
                <p className="value-item-desc ff">Inceptos porta urna vivamus molestie feugiat ultrices vitae hac id</p>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-12 mb-3">
            <div className="value-item d-flex align-items-start">
              <span className="value-icon"><i className="fa fa-cog"></i></span>
              <div>
                <h5 className="value-item-title ff-1">Creative</h5>
                <p className="value-item-desc ff">Inceptos porta urna vivamus molestie feugiat ultrices vitae hac id</p>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-12 mb-3">
            <div className="value-item d-flex align-items-start">
              <span className="value-icon"><i className="fa fa-diamond"></i></span>
              <div>
                <h5 className="value-item-title ff-1">Passion</h5>
                <p className="value-item-desc ff">Inceptos porta urna vivamus molestie feugiat ultrices vitae hac id</p>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-12 mb-3">
            <div className="value-item d-flex align-items-start">
              <span className="value-icon"><i className="fa fa-flower"></i></span>
              <div>
                <h5 className="value-item-title ff-1">Experienced</h5>
                <p className="value-item-desc ff">Inceptos porta urna vivamus molestie feugiat ultrices vitae hac id</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Right Side */}
      <div className="col-lg-6 col-12 d-flex justify-content-center">
        <img
          src="img/5.jpg"
          alt="Jewelry Value"
          className="value-img"
        />
      </div>
    </div>
  </div>
</section>
      
    </>
  )
}
