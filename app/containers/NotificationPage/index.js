/**
 *
 * NotificationPage
 *
 */

import React, { memo, useState } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Helmet } from 'react-helmet';
import { FormattedMessage } from 'react-intl';
import { createStructuredSelector } from 'reselect';
import { compose } from 'redux';

import { useInjectSaga } from 'utils/injectSaga';
import { useInjectReducer } from 'utils/injectReducer';
import makeSelectNotificationPage from './selectors';
import reducer from './reducer';
import saga from './saga';
import messages from './messages';

import NotificationItem from "components/NotificationItem";

import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Tag } from "primereact/tag";

import { GrMoney } from "react-icons/gr";
import { CgPill } from "react-icons/cg";
import { TbClockX } from "react-icons/tb";
import { PiCheckBold, PiXBold, PiArrowRightBold } from "react-icons/pi";

export function NotificationPage() {
  const [notifications] = useState([
    {
      id: 1,
      title: "Reimburse",
      desc: "Pengajuan reimburse transport telah disetujui.",
      date: "19 Okt 2025",
      status: "approved",
      type: "reimburse",
      isRead: false,
    },
    {
      id: 2,
      title: "Sickness",
      desc: "Laporan sakit ditolak karena tidak ada surat dokter.",
      date: "18 Okt 2025",
      status: "rejected",
      type: "sickness",
      isRead: true,
    },
    {
      id: 3,
      title: "Overtime",
      desc: "Pengajuan lembur sedang menunggu persetujuan.",
      date: "17 Okt 2025",
      status: "pending",
      type: "overtime",
      isRead: false,
    },
    {
      id: 4,
      title: "Reimburse",
      desc: "Pengajuan reimburse transport telah disetujui.",
      date: "19 Okt 2025",
      status: "approved",
      type: "reimburse",
      isRead: false,
    },
    {
      id: 5,
      title: "Sickness",
      desc: "Laporan sakit ditolak karena tidak ada surat dokter.",
      date: "18 Okt 2025",
      status: "rejected",
      type: "sickness",
      isRead: true,
    },
  ]);

  const typeIcon = {
    reimburse: <GrMoney size={24} color="#fff" />,
    sickness: <CgPill size={24} color="#fff" />,
    overtime: <TbClockX size={24} color="#fff" />,
  };

  const statusIcon = {
    approved: { icon: <PiCheckBold size={10} color="#fff" />, color: "bg-success" },
    rejected: { icon: <PiXBold size={10} color="#fff" />, color: "bg-danger" },
    pending: { icon: <PiArrowRightBold size={10} color="#fff" />, color: "bg-primary" },
  };

  useInjectReducer({ key: 'notificationPage', reducer });
  useInjectSaga({ key: 'notificationPage', saga });

  return (
    <div className="app-container pt-3">
      <div className="d-flex align-items-center mb-3">
        <button
          className="btn btn-text-secondary me-3"
          onClick={() => (window.location.href = "/")}
        >
          ←
        </button>
        <h5 className="mb-0">Notification</h5>
      </div>

      {notifications.map((item) => (
        <Card
          key={item.id}
          className="mb-0 shadow-sm border-0"
          style={{
            backgroundColor: item.isRead ? "#fff" : "#e8f3ff",
          }}
        >
          <div className="d-flex align-items-center mx-3 p-2">
            <div
              className="position-relative d-flex align-items-center justify-content-center me-3"
              style={{
                width: "45px",
                height: "45px",
                background: "linear-gradient(90deg, #ff4d4d, #cf1704)",
              }}
            >
              {typeIcon[item.type]}

               <div
                  className={`position-absolute bottom-0 end-0 rounded-circle border border-white d-flex align-items-center justify-content-center ${
                    (statusIcon[item.status] && statusIcon[item.status].color) || "bg-secondary"
                  }`}
                  style={{
                    width: 16,
                    height: 16,
                    transform: "translate(35%, 35%)",
                  }}
                >
                {(statusIcon[item.status] && statusIcon[item.status].icon) || (
                  <PiCheckBold size={10} color="#fff" />
                )}
              </div>
            </div>

            <div className="flex-grow-1">
              <div className="d-flex justify-content-between align-items-start">
                <strong>{item.title}</strong>
                <small className="text-muted">{item.date}</small>
              </div>
              <p className="mb-1 text-secondary" style={{ fontSize: "0.9rem" }}>
                {item.desc}
              </p>
              <Tag
                value={item.status}
                severity={
                  item.status === "approved"
                    ? "success"
                    : item.status === "rejected"
                    ? "danger"
                    : "warning"
                }
              />
            </div>
          </div>
        </Card>
      ))}
    </div>

  );
}

NotificationPage.propTypes = {
  dispatch: PropTypes.func.isRequired,
};

const mapStateToProps = createStructuredSelector({
  notificationPage: makeSelectNotificationPage(),
});

function mapDispatchToProps(dispatch) {
  return {
    dispatch,
  };
}

const withConnect = connect(
  mapStateToProps,
  mapDispatchToProps,
);

export default compose(
  withConnect,
  memo,
)(NotificationPage);
