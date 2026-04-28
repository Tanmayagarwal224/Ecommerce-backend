const JWT=require('jsonwebtoken')
const userModel=require('../models/userModel')
//protected Routes to token base

const requireSignIn=(req,res,next)=>{// in middleware next is 3rd argument ,firstly req is get after that next is validate and after that res is send ,if we dont used next then execution is stop
//if we dont used next then our previous code will not be shown 
// through next we validate the authenticate user


   
       try{
           const decode=JWT.verify(req.headers.authorization,process.env.JWT_SECRET)  // token in the headers
            req.user=decode;
           next()
       }
       catch(error){
           console.log(error)
       }
}

const isAdmin=async (req,res,next)=>{
    try{
        const user=await userModel.findById(req.user._id)

        if(user.role!== 1){
            return res.status(401).send({
              success:false,
              message:'UnAuthorized Access'
        })
    }

        else{
            next();
        }
    }
    catch(error){
       console.log(error)
       res.status(401).send({
        success:false,
        error,
        message:'Error in admin middleware'
       })
    }
}
module.exports={requireSignIn,isAdmin}