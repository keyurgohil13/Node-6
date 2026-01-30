
const { tokenVerify } = require("../../utils/jwt");

const auth= (req,res, next) =>{

    console.log("Header token ", req.headers.authorization);

    try{

        let token = req.headers.authorization?.split(' ')[1];

        if(!token){
            return res.status(400).json({message:"Token required."});
        }

        let isVerify = tokenVerify(token);

        if(isVerify == 'invalid signature'){
            return res.status(400).json({message:"Token Invalid"});
        }

        req.user = isVerify;
        next();



    }catch(err){

        return res.status(500).json({message:"Server error"});
    }
    

}

const authorized = (roles) =>{


    return (req,res, next) =>{

        if(!roles.includes(req.user.role)){
            res.status(400).json({message:"Not authorized.."});
        }

        next();
    }

}


module.exports = {auth,authorized};