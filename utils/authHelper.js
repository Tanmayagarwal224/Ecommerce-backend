const bcrypt=require('bcrypt')

 const hashPassword= async(password)=>{
   try{
    const saltRounds=10  // more saltRound is more security and but low the perfomance
      const hashedPassword = await bcrypt.hash(password,saltRounds)
       return hashedPassword
    }
   catch(error){
    console.log(error)
   }
}

const comparePassword=async(password,hashedPassword)=>{
    return bcrypt.compare(password,hashedPassword)
}
module.exports={hashPassword,comparePassword};
