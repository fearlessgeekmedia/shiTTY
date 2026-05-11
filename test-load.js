try {
  const pty = require('./node_modules/node-pty/build/Release/pty.node');
  console.log('Successfully loaded pty.node directly!');
} catch (e) {
  console.error('Failed to load pty.node directly:', e);
}
