const express = require('express');
require('dotenv').config()
const db = require('./config/db');
const routes = require('./routes/index');
const bodyParser = require('body-parser');

const server = express();
db();

server.use(bodyParser.urlencoded());
server.use('/api/v1', routes);


server.listen(process.env.PORT, (err) =>{
    if(!err){
        console.log(`Server start http://localhost:${process.env.PORT}`);
    }
})
