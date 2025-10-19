/**
 *
 * ProfileCard
 *
 */

import React, { memo } from 'react';
// import PropTypes from 'prop-types';
// import styled from 'styled-components';

import { FormattedMessage } from 'react-intl';
import messages from './messages';

function ProfileCard() {
  return (
    <div className="card profile-card text-white d-flex flex-row justify-content-between align-items-center p-3 border-0 shadow-sm mx-3">
      <div className="d-flex flex-column align-items-start">
        <div className="d-flex align-items-center mb-2">
          <img
            src="https://i.pravatar.cc/60?img=3"
            alt="Profile"
            className="rounded-circle border border-light me-3"
            width="60"
            height="60"
          />
          <div>
            <h5 className="mb-0 fw-bold">Tabay</h5>
            <p className="mb-0 fst-italic small">UI/UX Designer</p>
          </div>
        </div>

        <div>
          <span className="opacity-75 small d-block">Location</span>
          <span className="fw-semibold">Kantor Sahid</span>
        </div>
      </div>

      <div className="text-end d-flex flex-column align-items-end">
        <div>
          <p className="mb-0 small opacity-75">Member since</p>
          <p className="mb-0 fw-bold">01 Juni 2021</p>
        </div>
        <p className="mt-2 mb-0 small fw-semibold">ICO</p>
      </div>
    </div>
     
  );
}

ProfileCard.propTypes = {};

export default memo(ProfileCard);
