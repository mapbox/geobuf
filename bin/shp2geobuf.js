#!/usr/bin/env node

import {encode} from '../encode.js';
import Pbf from 'pbf';

let shapefile;
try {
    ({default: shapefile} = await import('shapefile'));
} catch (err) {
    if (err.code !== 'ERR_MODULE_NOT_FOUND' || !err.message.includes('shapefile')) throw err;
    console.error('shp2geobuf needs the "shapefile" package: npm install shapefile');
    process.exit(1);
}

const geojson = await shapefile.read(process.argv[2]);
process.stdout.write(Buffer.from(encode(geojson, new Pbf())));
