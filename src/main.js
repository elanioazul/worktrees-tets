import './style.css'
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

const map = new maplibregl.Map({
  container: 'map',
  style: {
    version: 8,
    sources: {
      hillshade_source: {
        type: 'raster-dem',
        encoding: 'terrarium',
        tiles: [
          'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',
        ],
        tileSize: 256,
        minzoom: 0,
        maxzoom: 14,
      },
      terrain_source: {
        type: 'raster-dem',
        encoding: 'terrarium',
        tiles: [
          'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',
        ],
        tileSize: 256,
        minzoom: 0,
        maxzoom: 14,
      },
    },
    layers: [
      {
        id: 'hills',
        type: 'hillshade',
        source: 'hillshade_source',
      },
    ],
    terrain: {
      source: 'terrain_source',
      exaggeration: 2,
    },
  },
  center: [-3.97300533, 40.79907993],
  zoom: 6,
});