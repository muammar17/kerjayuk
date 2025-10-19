/**
 *
 * Asynchronously loads the component for ActivityCard
 *
 */

import loadable from 'utils/loadable';

export default loadable(() => import('./index'));
