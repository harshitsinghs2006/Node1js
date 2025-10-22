// WE ARE WRITING THE DATABSE connectivity with node.js CODE HERE //

const mongoose = require('mongoose');

// DEFINE THE MONGODB CONNECTION URL
const mongoURL = 'mongodb://localhost:27017/hotsels' // REPLACE MY DATABASE WITH YOUR DATABASE NAME.Here we have already replcaed it with hotel database.

// SET UP MONGODB CONENCTION 
mongoose.connect(mongoURL, {
    useNewUrlParser: true,    // -> THIS PARAMETERS NEED TO BE PASSED TO ESTABLISH CONENCTION
    useUnifiedTopology: true
})