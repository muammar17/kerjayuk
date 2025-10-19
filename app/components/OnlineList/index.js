/**
 *
 * OnlineList
 *
 */

import React, { memo } from 'react';
// import PropTypes from 'prop-types';
// import styled from 'styled-components';

import { FormattedMessage } from 'react-intl';
import messages from './messages';

import { Avatar } from "primereact/avatar";
import { Card } from "primereact/card";

function OnlineList() {
  
  const people = [
    { name: "Jefri", role: "Samed", color: "#EAB8E4", img: "https://randomuser.me/api/portraits/men/1.jpg" },
    { name: "Zasami", role: "BSD", color: "#FFD966", img: "https://randomuser.me/api/portraits/women/2.jpg" },
    { name: "Sam", role: "Samed", color: "#A0D8EF", img: "https://randomuser.me/api/portraits/men/3.jpg" },
    { name: "Aido", role: "Samed", color: "#B8E986", img: "https://randomuser.me/api/portraits/men/4.jpg" },
    { name: "Erwin", role: "Samed", color: "#BCE0FD", img: "https://randomuser.me/api/portraits/men/5.jpg" },
    { name: "Aryo", role: "BSD", color: "#C2C2C2", img: "https://randomuser.me/api/portraits/men/6.jpg" },
    { name: "Risya", role: "BSD", color: "#D27D2D", img: "https://randomuser.me/api/portraits/women/7.jpg" },
    { name: "Nezha", role: "WiFi", color: "#E84C3D", img: "https://randomuser.me/api/portraits/women/8.jpg" },
  ];

  return (
    <Card title="PCS News" className="mt-3 fw-bold">
      <div className="d-flex justify-content-center mt-1">
        <div
          className="d-flex align-items-end p-3 shadow-sm bg-white"
          style={{ borderRadius: "50px", paddingRight: "25px" }}
        >
          {people.map((person, index) => (
            <div
              key={index}
              className="text-center"
              style={{ marginLeft: index === 0 ? 0 : "-12px" }}
            >
              <Avatar
                image={person.img}
                size="large"
                shape="circle"
                style={{
                  backgroundColor: person.color,
                  border: "3px solid white",
                  width: "50px",
                  height: "50px",
                }}
              />
              <div
                className="mt-1 fw-semibold"
                style={{ fontSize: "0.85rem" }}
              >
                {person.name}
              </div>
              <div
                style={{
                  fontSize: "0.5rem",
                  color: "gray",
                  marginTop: "-3px",
                }}
              >
                {person.role}
              </div>
            </div>
          ))}

          <div
            className="text-center"
            style={{ marginLeft: "-12px" }}
          >
            <div
              className="d-flex align-items-center justify-content-center rounded-circle text-white fw-bold"
              style={{
                backgroundColor: "#E84C3D",
                border: "3px solid white",
                width: "50px",
                height: "50px",
                fontSize: "0.65rem",
                flexDirection: "column",
              }}
            >
              <div>10</div>
              <div>more</div>
            </div>
            <div
              className="mt-1"
              style={{ fontSize: "0.85rem", color: "transparent" }}
            >
              •
            </div>
            <div
              style={{ fontSize: "0.5rem", color: "transparent" }}
            >
              •
            </div>
          </div>
        </div>
      </div>
    </Card>

  );
}

OnlineList.propTypes = {};

export default memo(OnlineList);
