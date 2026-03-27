const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// @expo/log-box imports react-dom/client for web overlays, which doesn't exist
// on a native-only project. We redirect 'react-dom' to a local empty shim so
// Metro resolves the entire react-dom/* import tree without failing.
config.resolver.extraNodeModules = {
  ...config.resolver.extraNodeModules,
  'react-dom': path.resolve(__dirname, 'shims/react-dom'),
};

module.exports = config;
