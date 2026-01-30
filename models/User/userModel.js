const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    firstName : {
        type:String,
        reuqired: true
    },
    lastName :{
        type: String,
        reuqired:true
    },
    username :{
        type:String,
        unique: true,
        reuqired:true
    },
    email:{
        type:String,
        unique:true,
        reuqired: true
    },
    password:{
        type:String,
        reuqired: true
    },
    role:{
        type:String,
        enum:['admin', 'teacher', 'student'],
        default: 'admin'
    }
});


const User = mongoose.model('users', userSchema);

module.exports = User;