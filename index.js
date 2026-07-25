const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();

app.use(cors());
app.use(bodyParser.json());

// MongoDB Atlas Connection
mongoose.connect(
    "mongodb://24104075_db_user:Kutti12345@ac-lmkysbc-shard-00-00.wdtnsb9.mongodb.net:27017,ac-lmkysbc-shard-00-01.wdtnsb9.mongodb.net:27017,ac-lmkysbc-shard-00-02.wdtnsb9.mongodb.net:27017/?ssl=true&replicaSet=atlas-14p3zu-shard-0&authSource=admin&appName=Cluster0"
)
.then(() => console.log("MongoDB Atlas Connected"))
.catch(err => console.log("MongoDB Connection Error:", err));

// Import Routes
const itemRoutes = require('./routes/itemRoutes');

// Use Routes
app.use('/api/items', itemRoutes);

// Root Route
app.get('/', (req, res) => {
    res.send('API is running successfully!');
});

// Start Server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});