const topo = require('world-atlas/countries-10m.json');
const { feature } = require('topojson-client');
const fc = feature(topo, topo.objects.countries);
require('fs').writeFileSync('c10m.geojson', JSON.stringify(fc));
console.log(fc.features.length);
