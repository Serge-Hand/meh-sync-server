const { PeerServer } = require('peer');

const peerServer = PeerServer({
  port: process.env.PORT || 9000,
  path: '/',
  host: '0.0.0.0' 
});

console.log('PeerJS server is running');
