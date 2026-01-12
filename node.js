const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Server hidup');
});

app.listen(PORT, () => {
  console.log(`Server jalan di port ${PORT}`);
});
