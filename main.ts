

import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
writeFileSync('/output/'+readdirSync('/input')[0].slice(0, - 2) + 'out', readFileSync('/input/'+readdirSync('/input')[0]).map(x => x^32*(96<(x|32) &&123>(x|32))))