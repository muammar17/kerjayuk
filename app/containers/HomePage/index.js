/*
 * HomePage
 *
 * This is the first thing users see of our App, at the '/' route
 *
 */

import React from 'react';
import { FormattedMessage } from 'react-intl';
import messages from './messages';

import Header from "components/Header";
import ProfileCard from "components/ProfileCard";
import ActivityCard from "components/ActivityCard";
import PCSNews from "components/PCSNews";
import OnlineList from "components/OnlineList";
import FooterMenu from "components/FooterMenu";

export default function HomePage() {
  return (
    <div className="app-container">
      <Header />
      <ProfileCard />
      <div className="px-3 pb-5">
        <ActivityCard />
        <PCSNews />
        <OnlineList />
      </div>
      <FooterMenu/>
    </div>

  );
}
