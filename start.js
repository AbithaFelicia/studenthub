// Custom start script to patch webpack config and start the dev server
const fs = require('fs');
const path = require('path');

// Set environment variables
process.env.NODE_OPTIONS = '--openssl-legacy-provider';
process.env.SKIP_PREFLIGHT_CHECK = 'true';
process.env.WDS_SOCKET_PORT = '0';

// Patch the webpack dev server config
const configPath = path.join(__dirname, 'node_modules', 'react-scripts', 'config', 'webpackDevServer.config.js');

try {
  let configContent = fs.readFileSync(configPath, 'utf8');
  
  // Check if already patched
  if (!configContent.includes('// PATCHED')) {
    // More robust replacement that preserves the entire line structure
    configContent = configContent.replace(
      /(allowedHosts:\s*)disableFirewall\s*\?\s*['"]all['"]\s*:\s*\[allowedHost\](,?)/,
      "$1'all'$2 // PATCHED"
    );
    
    // Write back the patched config
    fs.writeFileSync(configPath, configContent, 'utf8');
    console.log('✓ Webpack dev server config patched successfully');
  }
} catch (error) {
  console.warn('Warning: Could not patch webpack config:', error.message);
}

// Start react-scripts
require('react-scripts/scripts/start');
