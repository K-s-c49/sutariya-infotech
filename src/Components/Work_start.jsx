import React from "react";
import "./work_start.css"


const Work_start = () => {
  return (
    <div>
      {/* work-start */}
      <section className="work global-section">
        <div className="container global-inner">
          <div className="how-work">
            <h1>How We Work</h1>
          </div>

          <div className="how-work-icon">
            <div className="divider">
              <span className="line"></span>
              <span className="material-symbols-outlined">rocket_launch</span>
              <span className="line"></span>
            </div>
          </div>

          <div className="how-planning">
            <div className="planning-grid">

              {/* Planning 1 */}
              <div className="planning-1">
                <span className="material-symbols-outlined icon">edit_calendar</span>
                <div className="planning-title">
                  <h2>Planning Idea</h2>
                  <p>
                    Find the problem and organise the information to intuitively
                    prepare a simplified plan.
                  </p>
                </div>
              </div>

              {/* SVG Line 1 */}
              <svg x="0px" y="0px" width="312px" height="130px">
                <path
                  className="dashed1"
                  fill="none"
                  stroke="rgb(95, 93, 93)"
                  strokeWidth="1"
                  strokeDasharray="1300"
                  strokeDashoffset="0"
                  d="M3.121,2.028 C3.121,2.028 1.003,124.928 99.352,81.226 C99.352,81.226 272.319,21.200 310.000,127.338"
                ></path>
                <path
                  className="dashed2"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeDasharray="6"
                  strokeDashoffset="1300"
                  d="M3.121,2.028 C3.121,2.028 1.003,124.928 99.352,81.226 C99.352,81.226 272.319,21.200 310.000,127.338"
                ></path>
              </svg>

              {/* Planning 2 */}
              <div className="planning-2">
                <div className="planning-titles">
                  <h2>Design</h2>
                  <p>
                    We work to bring emotions to logic by prioritizing the look
                    and feel of the app.
                  </p>
                </div>
                <span className="material-symbols-outlined icon">
                  design_services
                </span>
              </div>

              {/* SVG Line 2 */}
              <svg
                x="0px"
                y="0px"
                width="312px"
                height="130px"
                style={{ marginLeft: "70px" }}
              >
                <path
                  className="dashed1"
                  fill="none"
                  stroke="rgb(95, 93, 93)"
                  strokeWidth="1"
                  strokeDasharray="1300"
                  strokeDashoffset="0"
                  d="M311.000,0.997 C311.000,0.997 313.123,123.592 214.535,79.996 C214.535,79.996 41.149,20.122 3.377,125.996"
                ></path>
                <path
                  className="dashed2"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeDasharray="6"
                  strokeDashoffset="1300"
                  d="M311.000,0.997 C311.000,0.997 313.123,123.592 214.535,79.996 C214.535,79.996 41.149,20.122 3.377,125.996"
                ></path>
              </svg>

              {/* Planning 3 */}
              <div className="planning-3">
                <span className="material-symbols-outlined icon">
                  developer_guide
                </span>
                <div className="planning-title">
                  <h2>Development</h2>
                  <p>
                    With meticulous development, we leverage incredible features
                    and functions with expert engineering.
                  </p>
                </div>
              </div>
            </div>

            {/* Side Image */}
            <div className="planning-image">
              <img src="images/process1.webp" height="300px" width="300px" alt="" />
            </div>
          </div>
        </div>
      </section>

      {/* work-end */}
    </div>
  );
};

export default Work_start;
