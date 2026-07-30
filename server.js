const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Unga Standard MongoDB Atlas Cloud Connection String
const MONGO_URI = "mongodb://priyangapriyangam6_db_user:fKBtoOCRbGvyrBUY@ac-xhbot8a-shard-00-00.jtqbybs.mongodb.net:27017,ac-xhbot8a-shard-00-01.jtqbybs.mongodb.net:27017,ac-xhbot8a-shard-00-02.jtqbybs.mongodb.net:27017/portfolio?ssl=true&replicaSet=atlas-k7t2rp-shard-0&authSource=admin&appName=Cluster0";

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB Atlas Cloud Successfully!'))
  .catch(err => console.error('❌ Connection Error:', err));

// Routes
const projectRoutes = require('./routes/projectRoutes');
app.use('/api/projects', projectRoutes);

app.listen(5000, () => console.log('🚀 Server running on port 5000'));