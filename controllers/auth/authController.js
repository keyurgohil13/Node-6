const User = require("../../models/User/userModel");
const bcrypt = require('bcrypt');
const {generateToken} = require('../../utils/jwt');

const register =async (req, res) =>{

   try{
    const {firstName, lastName, password, email, username} = req.body;
    
    if(!firstName || !lastName || !password || !email || !username){
        return res.status(400).json({message:"All fields required."});
    }

    let user = await User.findOne({username});
    console.log("User???", user);
    
    if(user){
        return res.status(400).json({message:"Username already in use"});
    }

    let userEmail = await User.findOne({email});

    if(userEmail){
        return res.status(400).json({message:"Email already register"});
    }

    let hashPassword =await bcrypt.hash(password, 12);

    let registerUser = await User.create({...req.body, password:hashPassword});

    return res.status(201).json({message:"User register.", registerUser});


   }catch(err){ 

    return res.status(500).json({message:"Server error"});

   }
    

}


const login  =async (req, res) =>{

    try{

        let {username, password} = req.body;

        if(!username || !password){
            return res.status(400).json({message:"All fields require."});
        }

        let user = await User.findOne({username});

        if(!user){
            return res.status(400).json({message:"User not exist.."});
        }

        let passVerify = await bcrypt.compare(password, user.password);

        if(!passVerify){
            return res.status(400).json({message:"Wrong password"});
        }

        let token = generateToken({id:user.id, role:user.role});//

        return res.status(200).json({message:"User login.", token});

    }catch(err){

        return res.status(500).json({message:"Server Error"});
    }


}


module.exports = {register, login};