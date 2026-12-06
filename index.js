const express = require('express');

const app = express();
const port = Number(process.env.PORT || 3000);

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

const server = app.listen(port);

server.once('listening', () => {
  console.log(`Server listening on port ${server.address().port}`);
});
