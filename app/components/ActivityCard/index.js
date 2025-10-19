/**
 *
 * ActivityCard
 *
 */

import React, { memo } from 'react';
// import PropTypes from 'prop-types';
// import styled from 'styled-components';

import { FormattedMessage } from 'react-intl';
import messages from './messages';

import { Card } from "primereact/card";

import { FaClock, FaSyncAlt, FaArrowUp } from "react-icons/fa";
import { FiRotateCw } from "react-icons/fi";
import { LuClock9, LuClock6 } from "react-icons/lu";

function ActivityCard() {
  return (
    <Card title="Today's Activity" className="mt-3 fw-bold">
     <div className="container text-center mt-4">
        <div className="row justify-content-center">
          <div className="col-4 d-flex flex-column align-items-center">
            <LuClock9 size={28} color="#FF4D4D" />
            <h6 className="mt-2 mb-0 fw-bold text-black">08:30</h6>
            <small className="text-muted">Check In</small>
          </div>

          <div className="col-4 d-flex flex-column align-items-center">
            <div className="position-relative d-inline-block" style={{ width: "40px", height: "28px" }}>
              <FiRotateCw
                size={28}
                color="#FF4D4D"
                style={{ position: "absolute", top: 0, left: 0 }}
              />
              <span
                style={{
                  position: "absolute",
                  top: "2px",
                  left: "9px",
                  fontSize: "1rem",
                  fontWeight: "bold",
                  color: "#FF4D4D",
                }}
              >
                8
              </span>
            </div>
            <h6 className="mt-2 mb-0 fw-bold text-red">
              03:00:00
            </h6>
            <small className="text-muted">Working Hours</small>
          </div>

          <div className="col-4 d-flex flex-column align-items-center">
            <LuClock6 size={28} color="#FF4D4D" />
            <h6 className="mt-2 mb-0 fw-bold text-dark">--:--</h6>
            <small className="text-muted">Check Out</small>
          </div>
        </div>
      </div>
    </Card>
  );
}

ActivityCard.propTypes = {};

export default memo(ActivityCard);
