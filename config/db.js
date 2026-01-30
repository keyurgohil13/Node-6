const mongoose = require('mongoose');

const db = () =>{


    mongoose.connect(process.env.DBURL).then(()=>{
        console.log("DB Connected.");
        
    }).catch((err) =>{
        console.log("DB not connected", err);
    })

}

module.exports = db;