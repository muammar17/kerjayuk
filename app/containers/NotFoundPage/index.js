/**
 * NotFoundPage
 *
 * This is the page we show when the user visits a url that doesn't have a route
 *
 */

import React from 'react';
import { FormattedMessage } from 'react-intl';

import messages from './messages';

export default function NotFound() {
  return (
    <div className="text-center p-5">
      <h2>🚧 Page Not Found</h2>
      <p>Halaman ini belum tersedia.</p>
    </div>
  );
}
