const mongoose=require('mongoose')

const connectDb= async()=>{
   /*
    try{
       const conn=await mongoose.connect(process.env.MONGO_URL)
       console.log(`connected to Mongodb Database ${conn.connection.host}`)
    }
    catch(error){
       console.log(`Error in Mongodb ${error}`) 
    }
*/

let isConnected=false;
   try{
     await mongoose.connect(process.env.MONGO_URL,{
      useNewUrlParser:true,
      useUnifiedTopology:true,
     })
     isConnected=true;
     console.log('connected to mongoDb database');
   }
   catch(error){
     console.log('Error while connecting to mongodb',error)
   }
}

module.exports=connectDb;