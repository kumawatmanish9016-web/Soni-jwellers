import React from "react";
import "../App.css";
import { Link } from 'react-scroll';

export default function Seventh() {
  return (
    <>
      {/* Need More Help Section */}
      <section className="help-section">
        <div className="container text-center py-5">
          <h2 className="help-title ff-1">Need more help?</h2>
          <p className="help-desc ff">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
            tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
          </p>
        </div>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="help-box text-center">
                <span className="help-icon">
                  <i className="fa fa-comments-o"></i>
                </span>
                <h4 className="help-box-title mt-3 ff-1">Customer Service</h4>
                <p className="help-box-desc ff">
                  Bibendum dictumst morbi risus in augue himenaeos nunc nisl
                  faucibus
                </p>

                  <Link
                    to="shopSection"       // same as target section’s id or name
                    smooth={true}
                    duration={100}
                    offset={-70}           // optional, adjusts scroll position
                    className="shop-btn mt-3 ff text-decoration-none"
                  >
               Chat now
                  </Link>
                
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="help-box text-center">
                <span className="help-icon">
                  <i className="fa fa-envelope-o"></i>
                </span>
                <h4 className="help-box-title mt-3 ff-1">Send Ticket</h4>
                <p className="help-box-desc ff">
                  Bibendum dictumst morbi risus in augue himenaeos nunc nisl
                  faucibus
                </p>

                  <Link
                    to="shopSection"       // same as target section’s id or name
                    smooth={true}
                    duration={100}
                    offset={-70}           // optional, adjusts scroll position
                    className="shop-btn mt-3 ff text-decoration-none"
                  >
              Contact us
                  </Link>
                
              </div>
            </div>
            <div className="col-lg-4 col-md-12 mb-4">
              <div className="help-box text-center">
                <span className="help-icon">
                  <i className="fa fa-newspaper-o"></i>
                </span>
                <h4 className="help-box-title mt-3 ff-1">News & Article</h4>
                <p className="help-box-desc ff">
                  Bibendum dictumst morbi risus in augue himenaeos nunc nisl
                  faucibus
                </p>

                <Link
                    to="shopSection"       // same as target section’s id or name
                    smooth={true}
                    duration={100}
                    offset={-70}           // optional, adjusts scroll position
                    className="shop-btn mt-3 ff text-decoration-none"
                  >
              Read Now
                  </Link>
             
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer-section">
        <div className="container">
          <div className="row footer-row">
            <div className="col-md-4 col-12 mb-4 mb-md-0">
              <div className="footer-box">
                <h4 className="footer-title ff-1">Head Office</h4>
                <p>
                  <i className="fa fa-map-marker ff"></i> Municipal Goudam Road
                  Near Shwetambar Jain temple, Abu Road, Rajasthan 307026
                </p>
                <p>
                  <i className="fa fa-envelope ff"></i> redescreation@gmail.com
                </p>
                <p>
                  <i className="fa fa-phone ff"></i> +91 63506 92755
                </p>
              </div>
            </div>
            <div className="col-md-4 col-12 mb-4 mb-md-0">
              <div className="footer-box">
                <h4 className="footer-title ff-1">Support</h4>
                <p className="ff">Help Center</p>
                <p className="ff">Ticket</p>
                <p className="ff">Support Center</p>
                <p className="ff">Faq</p>
              </div>
            </div>
            <div className="col-md-4 col-12 mb-4 mb-md-0">
              <div className="footer-box">
                <h4 className="footer-title ff-1">Newsletter</h4>
                 <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut
                  elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus
                  leo.
                </p>
              </div>
            </div>
          </div>
          <div className="footer-bottom text-center mt-4 social-icons">
            <div className="footer-social mb-2">
              <i className="fa fa-instagram"></i>
              <i className="fa fa-facebook"></i>
              <i className="fa fa-twitter"></i>
              <i className="fa fa-youtube-play"></i>
            </div>
            <div className="footer-links mb-2 ff-1">
              <span>Terms</span>
              <span>Legal Notice</span>
              <span>Legal Notice</span>
            </div>
            <div className="footer-logo mb-2">
              <img
                src="img/l0go.png"
                alt="Soni Somalal"
                style={{ height: "40px" }}
              />
            </div>
            <div className="footer-copy">
              Copyright © 2025, All rights reserved. Powered by Redes Creation.
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
