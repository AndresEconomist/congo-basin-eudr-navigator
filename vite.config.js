import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  optimizeDeps: {
    exclude: ['geotiff'],
  },
  test: {
    environment: 'jsdom',
  },
  server: {
    proxy: {
      '/proxy/eox': { target: 'https://tiles.maps.eox.at', changeOrigin: true, rewrite: (p) => p.replace(/^\/proxy\/eox/, '') },
      '/proxy/gfw': { target: 'https://tiles.globalforestwatch.org', changeOrigin: true, rewrite: (p) => p.replace(/^\/proxy\/gfw/, '') },
      '/proxy/stac': { target: 'https://earth-search.aws.element84.com', changeOrigin: true, rewrite: (p) => p.replace(/^\/proxy\/stac/, '') },
      '/proxy/s2cogs': { target: 'https://sentinel-cogs.s3.us-west-2.amazonaws.com', changeOrigin: true, rewrite: (p) => p.replace(/^\/proxy\/s2cogs/, '') },
      '/proxy/wayback-cfg': { target: 'https://s3-us-west-2.amazonaws.com/config.maptiles.arcgis.com', changeOrigin: true, rewrite: (p) => p.replace(/^\/proxy\/wayback-cfg/, '') },
      '/proxy/wayback': { target: 'https://wayback.maptiles.arcgis.com', changeOrigin: true, rewrite: (p) => p.replace(/^\/proxy\/wayback/, '') },
      '/proxy/esri': { target: 'https://server.arcgisonline.com', changeOrigin: true, rewrite: (p) => p.replace(/^\/proxy\/esri/, '') },
      '/proxy/nominatim': { target: 'https://nominatim.openstreetmap.org', changeOrigin: true, rewrite: (p) => p.replace(/^\/proxy\/nominatim/, '') },
      '/proxy/gbif': { target: 'https://api.gbif.org', changeOrigin: true, rewrite: (p) => p.replace(/^\/proxy\/gbif/, '') },
      '/proxy/cites': { target: 'https://api.speciesplus.net', changeOrigin: true, rewrite: (p) => p.replace(/^\/proxy\/cites/, '') },
    },
  },
});
