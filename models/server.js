const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB Atlas Connection
mongoose.connect(
    "mongodb+srv://24104075_db_user:<db_password>@cluster0.wdtnsb9.mongodb.net/?appName=Cluster0"
)
.then(() => console.log("MongoDB Atlas Connected"))
.catch(err => console.log("MongoDB Connection Error:", err));

// Routes
const itemRoutes = require('./routes/itemRoutes');

app.use('/api/items', itemRoutes);

// Start Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});