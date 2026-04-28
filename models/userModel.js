const mongoose=require('mongoose')
const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,  // trim is used for remove the white  space 
    },

    email:{
        type:String,
        required:true,
        unique:true    // we use unique property at here just because of only 1 user login with 1 email id 
    },
    password:{
        type:String,
        required:true,
    },
    phone:{
        type:String,
        required:true,
    },
    address:{
        type: {},
        required:true,
    },

    answer:{
        type:String,
        required:true,
    },
    role:{
        type:Number,
        default:0
    },
},{timestamps:true})

const User=mongoose.model('users',userSchema)
module.exports=User