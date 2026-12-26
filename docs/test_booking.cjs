/* Production booking regression entry point. Fixtures cover the current shared two-stage flow. */
const path = require('node:path');
process.argv[2] ||= path.join(__dirname,'../clients/roermondsetaxi/app.js');
require('./test_roermond_steps.cjs');
