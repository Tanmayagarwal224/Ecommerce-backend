const mongoose=require('mongoose')
const slugify=require('slugify')
const orderSchema=new mongoose.Schema({
   products:[{
    type:mongoose.objectId,
    ref:"Product"
   },

   ],

   payment:{},
    buyer:{
        type:mongoose.objectId,
        ref:"User"
    
   },
   status:{
     type:String,
     default:'Not Process',
     enum:["Not Process","Processing","Shipped","delivered","cancel"]
   }

},
 {timestamps:true}
)
const order=mongoose.model('Order',orderSchema)
module.exports=order