const fs = require('fs');
const path = require('path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
// The joke: doomsday lands on a Tuesday because that's when our calendars are most crowded -- the universe picking the day out of pure spite.
const text = 'The world ends on a Tuesday, because the universe has read our calendars and chosen the day with the most meetings scheduled, purely out of spite.';

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text + '\n');
