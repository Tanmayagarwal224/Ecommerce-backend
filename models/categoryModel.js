const mongoose=require('mongoose')
const slugify=require('slugify')
const categorySchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true,
    },

    slug:{
        type:String,
        lowercase:true,
    }
    // slugify is a library used to convert a string into a URL-friendlly "slug"  A slug is typically used in URLs to identify a resource in a readable and SEO-friendly way.
// slugify is also used for convert the whitespace with "-" so through this admin-router like that url is create and it is good for website achieve

})
const Category=mongoose.model('category',categorySchema)
module.exports=Category