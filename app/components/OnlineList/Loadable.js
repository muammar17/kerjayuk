/**
 *
 * Asynchronously loads the component for OnlineList
 *
 */

import loadable from 'utils/loadable';

export default loadable(() => import('./index'));
