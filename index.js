// index.js
const express = require('express');
const app = express();
const port = 3000;

const bookRoutes = require('./routes/bookRoutes');
app.use(express.urlencoded({ extended: true }));

app.use(express.json());
app.use('/books', bookRoutes);

app.get('/', (req, res) => {
  res.send('📚 Book Library API is running');
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
