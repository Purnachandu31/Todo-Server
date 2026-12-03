const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();
const userRoutes= require('./src/routes/userRoutes');

const app = express();
app.use(bodyParser.json());
app.use(cors());


 mongoose.connect(`${process.env.MONGO_URI}`).then(() => {
  console.log('Connected to MongoDB');
}).catch((error) => {
  console.error('Error connecting to MongoDB:', error);
}   );

app.get('/', (req, res) => {
  res.send('Express server is running');
});

app.use('/api/users', userRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
