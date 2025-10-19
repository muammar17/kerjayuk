/**
 *
 * FooterMenu
 *
 */

import React, { memo , useState} from 'react';
// import PropTypes from 'prop-types';
// import styled from 'styled-components';

import { FormattedMessage } from 'react-intl';
import messages from './messages';

import { Button } from "primereact/button";

function FooterMenu() {
  const [active, setActive] = useState("home");

  const menuItems = [
    { id: "home", icon: "pi pi-home", label: "Home" },
    { id: "attendance", icon: "pi pi-calendar", label: "Attendance" },
    { id: "checkout", icon: "pi pi-sign-out", label: "Check Out" },
    { id: "form", icon: "pi pi-file", label: "Form" },
    { id: "setting", icon: "pi pi-cog", label: "Setting" },
  ];

  return (
    <div className="footer-menu-container">
      {menuItems.map((item) => (
        <div
          key={item.id}
          className={`footer-item ${
            item.id === "checkout" ? "footer-checkout" : ""
          } ${active === item.id ? "active" : ""}`}
          onClick={() => setActive(item.id)}
        >
          <Button
            icon={item.icon}
            text={item.id !== "checkout"}
            rounded={item.id === "checkout"}
            className={`${
              item.id === "checkout" ? "checkout-btn" : "footer-btn"
            } ${active === item.id ? "active" : ""}`}
          />
          <div className="footer-label">{item.label}</div>
        </div>
      ))}
    </div>
  );
}

FooterMenu.propTypes = {};

export default memo(FooterMenu);
