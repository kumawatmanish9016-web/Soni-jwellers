import React from "react";
import "../App.css";

export default function Third() {
  return (
    <>
   <section className="collections-section position-relative mt-5 mb-5">
  <div className="collections-bg">
    <div className="collections-overlay"></div>
    <div className="col-bg-c">
      <div className="container text-center py-5">
        <h2 className="collections-title ff-1 text-white">
          Discover Collections
        </h2>
        <p className="collections-desc ff text-black">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
          tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
        </p>
      </div>
    </div>
  </div>
  <div className="featured-card">
    <h3 className="featured-title ff-1">Featured Product</h3>
    <div className="featured-divider"></div>
  </div>
</section>
    </>
  );
}
