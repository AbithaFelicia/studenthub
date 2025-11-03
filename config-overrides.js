module.exports = function override(config, env) {
  // Fix for allowedHosts error in webpack dev server
  if (env === 'development') {
    config.devServer = config.devServer || {};
    config.devServer.allowedHosts = 'all';
  }
  return config;
};
