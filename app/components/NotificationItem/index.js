/**
 *
 * NotificationItem
 *
 */

import React, { memo } from 'react';
// import PropTypes from 'prop-types';
// import styled from 'styled-components';

import { FormattedMessage } from 'react-intl';
import messages from './messages';

import { Card } from "primereact/card";
import { Tag } from "primereact/tag";

function NotificationItem({ title, desc, date, status }) {
  const statusColor = {
    approved: "success",
    rejected: "danger",
    pending: "warning",
  };

  return (
    <Card className="mb-2">
      <div className="flex justify-content-between">
        <strong>{title}</strong>
        <small>{date}</small>
      </div>
      <p>{desc}</p>
      <Tag value={status} severity={statusColor[status] || "info"} />
    </Card>

  );
}

NotificationItem.propTypes = {};

export default memo(NotificationItem);
