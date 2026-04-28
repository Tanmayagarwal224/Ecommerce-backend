const userModel=require('../models/userModel')
const { hashPassword, comparePassword } = require('../utils/authHelper')
const JWT=require('jsonwebtoken')
const registerController=async (req,res)=>{
    try{
       const{name,email,password,phone,address,answer} =req.body

       //validations

       if(!name){
         return res.send({message:'Name is Required'})
       }

       if(!email){
        return res.send({message:'Email is required'})
       }

       if(!password){
        return res.send({message:'Password is required'})
       }

       if(!phone){
        return res.send({message:'Phone is required'})
       }

       if(!address){
        return res.send({message:'address is required'})
       }

        if(!answer){
        return res.send({message:'answer is required'})
       }

       //check user
       const existingUser= await userModel.findOne({email:email})

       //existing user
       if(existingUser){
          return res.status(200).send({
             success:true,
             message:'Already Register please login',
          })
       }
         //register user

         const hashedPassword=await hashPassword(password)

         //save
            const user=await new userModel({name,email,phone,address,password:hashedPassword,answer}).save()

         res.status(201).send({
          success:true,
          message:'user Register successfully'
          ,user
         })
    }
    catch(error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in Registeration',
            error
        })
    }
}


//LOGIN CONTROLLER

const loginController= async (req,res)=>{
   try{
      const {email,password}=req.body
      //validation

      if(!email || !password){
        return res.status(404).send({
          success:false,
          message:'Invalid email or password'
        })
      }
      const user=await userModel.findOne({email})
      if(!user){
        return res.status(404).send({
          success:false,
          message:'Email is not registered',
        })
      }
      const match=await comparePassword(password,user.password)
      if(!match){
        return res.status(401).send({
          success:false,
          message:'Invalid Password'
        })
      }
      
      //token created
                               // id in the below line is cretaed automatically by mongodb database on the basis of objectId
      const token=await JWT.sign({_id:user._id},process.env.JWT_SECRET,{expiresIn:'7d'}
     //sign method is used for create a token   
      )//sign method takes 3 argument (payload,secret key,options)
      res.status(200).send({
        success:true,
        message:'login successfully',
        user:{
          name:user.name,
          email:user.email,
          phone:user.phone,
          address:user.address,
          role:user.role
        },
        token,
      })
   }
   catch(error){
    console.log(error)
    res.status(500).send({
      success:false,
      message:'Error in Login',
      error
    })
   }
}

//forgot password
const forgotPasswordController= async(req,res)=>{
    try{
        const {email,answer,newPassword} =req.body
        if(!email){
          res.status(400).send({
            message:'Email is required'
          })
        }

        if(!answer){
          res.status(400).send({
            message:'answer is required'
          })
        }

        if(!newPassword){
          res.status(400).send({
            message:'New Password is required'
          })
        }
        //check
        const user=await userModel.findOne({email,answer})
        //validation
        if(!user){
          return res.status(404).send({
             success:'Wrong Email or Answer'
          })
        }

        const hashed=await hashPassword(newPassword)
        await userModel.findByIdAndUpdate(user._id,{password:hashed})
        res.status(200).send({
          success:true,
          message:'Password Reset Successfully'
        })
    }
    catch(error){
      res.send({
        success:false,
        message:"something went wrong",
        error
      })
    }
}

 const testController=(req,res)=>{
  try{
  res.send('Protected Route')
  }
 catch(error){
  console.log(error)
  res.send({error})
 }
}

//update profile
const updateProfileController=async(req,res)=>{
  try{
    const {name,email,password,address,phone}=req.body
    const user=await userModel.findById(req.user._id)
    
    //password

    if(password && password.lenth <6){
        return res.json({error:'Password is required and 6 character long'})
    }
    
      const hashedPassword=password  ? await hashPassword(password) : undefined
   
    const updateUser=await userModel.findByIdAndUpdate(req.user._id,{
      name:name || user.name,
      password: hashedPassword  || user.password,
      address:address || user.address
    },{new:true})

    res.status(200).send({
      success:true,
      message:'Profile Updated Successfully'
    })
  }
  catch(error){
    console.log(error)
    res.status(400).send({
      success:false,
      message:'Error while update profile'
    })
  }
}
module.exports={registerController,loginController,testController,forgotPasswordController,updateProfileController}