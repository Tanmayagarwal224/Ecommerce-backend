const mongoose=require('mongoose');


const productSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },

    slug:{
        type:String,
        required:true,
    },

    description:{
        type:String,
        required:true,
    },

    price:{
        type:Number,
        required:true,
    },

    category:{
        type:mongoose.ObjectId,
        ref:'category',
        required:true
    },

    quantity:{
      type:Number,
      required:true   
    },

    photo:{
         data:Buffer, // Buffer is a type to save an image or a file
         contentType:String
    },

    shipping:{
        type:Boolean,  // it is used to show the status of a model or product that it is delivered or not
    }



},{timestamps:true})   // it is automatically added in database,timestamps added 2 fields 1. is cretaeAt in which date and created time 2. is updatedat date and time

const ProductsSchema=new mongoose.model('product',productSchema)
module.exports=ProductsSchema;