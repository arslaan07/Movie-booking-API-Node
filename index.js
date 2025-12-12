const express = require('express');
const app = express();

const bodyParser = require('body-parser');
const env = require('dotenv');
const mongoose = require('mongoose');
env.config();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.get('/home', (_req, res) => {
    return res.json({
        success: true,
    })
});
app.listen(process.env.PORT, async () => {
    console.log(`Server is running on port ${process.env.PORT}`);
    console.log(`Database URL: ${process.env.DB_URL}`);
    try {
        await mongoose.connect(process.env.DB_URL);
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('\n❌ MongoDB Connection Error:', error.message);
        console.error('\nTo fix this issue:');
        console.error('1. Fix MongoDB config: sudo sed -i "s/^authorization: enabled/#authorization: enabled/" /etc/mongod.conf');
        console.error('2. Start MongoDB: sudo systemctl start mongod');
        console.error('3. Check status: sudo systemctl status mongod\n');
    }
});