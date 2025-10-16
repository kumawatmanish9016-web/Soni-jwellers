import React from "react";
import "../App.css";

export default function Forth() {
  return (
    <>
      <section className="choose-section py-5">
        <div className="container">
          <div className="text-center mb-4">
            <p className="choose-label ff">WHY CHOOSE US</p>
            <h2 className="choose-title ff-1">
              Bright and shiny jewelry made just for you
            </h2>
            <p className="choose-desc ff">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
              tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </p>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-4 col-md-12 mb-4">
              <div className="choose-box text-center">
                <span className="choose-icon">
                  <i className="fa fa-diamond"></i>
                </span>
                <h4 className="choose-box-title mt-3 ff-1">Good Material</h4>
                <p className="choose-box-desc ff">
                  Bibendum dictumst morbi risus in augue himenaeos nunc nisl
                  faucibus
                </p>
              </div>
            </div>
            <div className="col-lg-4 col-md-12 mb-4">
              <div className="choose-box text-center">
                <span className="choose-icon">
                  <i className="fa fa-headphones"></i>
                </span>
                <h4 className="choose-box-title mt-3 ff-1">
                  Professional Expert
                </h4>
                <p className="choose-box-desc ff">
                  Bibendum dictumst morbi risus in augue himenaeos nunc nisl
                  faucibus
                </p>
              </div>
            </div>
            <div className="col-lg-4 col-md-12 mb-4">
              <div className="choose-box text-center">
                <span className="choose-icon">
                  <i className="fa fa-headphones"></i>
                </span>
                <h4 className="choose-box-title mt-3 ff-1">
                  24/7 Premium Support
                </h4>
                <p className="choose-box-desc ff">
                  Bibendum dictumst morbi risus in augue himenaeos nunc nisl
                  faucibus
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
