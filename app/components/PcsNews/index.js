/**
 *
 * PcsNews
 *
 */

import React, { memo } from 'react';
// import PropTypes from 'prop-types';
// import styled from 'styled-components';

import { FormattedMessage } from 'react-intl';
import messages from './messages';

import { Card } from "primereact/card";
import { Avatar } from "primereact/avatar";
import { Carousel } from "primereact/carousel";

function PcsNews() {
  const responsiveOptions = [
    {
      breakpoint: "1400px",
      numVisible: 1,
      numScroll: 1,
    },
    {
      breakpoint: "1024px",
      numVisible: 1,
      numScroll: 1,
    },
    {
      breakpoint: "768px",
      numVisible: 1,
      numScroll: 1,
    },
    {
      breakpoint: "560px",
      numVisible: 1,
      numScroll: 1,
    },
  ];

  const data = [
    {
      name: "Ana Riswati",
      date: "Senin, 30 Mei 2022",
      avatar: "https://i.pravatar.cc/40?img=1",
      sentences: [
        "Kalimat 1 - Lorem ipsum dolor sit amet consec",
        "Kalimat 2 - Lorem ipsum dolor sit amet consec",
        "Kalimat 3 - Lorem ipsum dolor sit amet consec",
        "Kalimat 4 - Lorem ipsum dolor sit amet consec",
      ],
    },
    {
      name: "Budi Santoso",
      date: "Selasa, 31 Mei 2022",
      avatar: "https://i.pravatar.cc/40?img=2",
      sentences: [
        "Kalimat 1 - Lorem ipsum dolor sit amet consec",
        "Kalimat 2 - Lorem ipsum dolor sit amet consec",
        "Kalimat 3 - Lorem ipsum dolor sit amet consec",
        "Kalimat 4 - Lorem ipsum dolor sit amet consec",
      ],
    },
    {
      name: "Citra Dewi",
      date: "Rabu, 1 Juni 2022",
      avatar: "https://i.pravatar.cc/40?img=3",
      sentences: [
        "Kalimat 1 - Lorem ipsum dolor sit amet consec",
        "Kalimat 2 - Lorem ipsum dolor sit amet consec",
        "Kalimat 3 - Lorem ipsum dolor sit amet consec",
        "Kalimat 4 - Lorem ipsum dolor sit amet consec",
      ],
    },
  ];

  const cardTemplate = (item) => (
    <Card
      className="shadow-sm border-0 rounded-4 p-3 mx-auto"
      style={{ width: "380px", backgroundColor: "#fff" }}
    >
      <div className="d-flex justify-content-between align-items-start mb-2">
        <div className="d-flex align-items-center">
          <img
            src={item.avatar}
            alt={item.name}
            className="rounded-circle me-2"
            width="40"
            height="40"
          />
          <span className="fw-bold text-danger">{item.name}</span>
        </div>
        <div className="text-end small text-muted">
          <div>{item.date.split(",")[0]}</div>
          <div>{item.date.split(",")[1]}</div>
        </div>
      </div>

      <div className="text-secondary" style={{ fontSize: "14px", lineHeight: "1.6" }}>
        {item.sentences.map((text, index) => (
          <div key={index}>{text}</div>
        ))}
      </div>
    </Card>
  );
  
  return (
    <Card title="PCS News" className="mt-3 fw-bold">
      <div className="container p-0 d-flex justify-content-center">
        <div style={{ width: "380px" }}>
          <Carousel
            value={data}
            itemTemplate={cardTemplate}
            numVisible={1}
            numScroll={1}
            responsiveOptions={responsiveOptions}
            circular
            showIndicators
            showNavigators={false}
            autoplayInterval={4000}
          />
        </div>
      </div>
    </Card>
  );
}

PcsNews.propTypes = {};

export default memo(PcsNews);
