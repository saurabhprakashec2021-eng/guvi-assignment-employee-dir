const express = require('express');

const app = express();
const HOST = process.env.HOST || '127.0.0.1';
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('<h1>Employee Directory</h1><p>Initial project scaffold is running.</p>');
});

app.listen(PORT, HOST, () => {
  console.log(`Employee Directory listening at http://${HOST}:${PORT}`);
});
