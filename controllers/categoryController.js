const slugify=require('slugify')
const Category = require("../models/categoryModel")

const createCategoryController=async(req,res)=>{
    try{
        const{name}=req.body
        if(!name){
           return res.status(401).send({message:'Name is required'})
        }
         const existingCategory=await Category.findOne({name})
         if(existingCategory){
            return res.status(200).send({
                success:false,
                message:'Category Already Exists'
            })
         }

         const savecategory=await new Category({name,slug:slugify(name)}).save()
         res.status(201).send({success:true,message:'new category created',savecategory})
    }    
    catch(error){
        console.log(error)
        res.status(500).send({
            success:false,
            error,
            message:'Error in category'
        })
    }
}



//update category

 const updateCategoryController=async(req,res)=>{
    try{
        const{name} =req.body
        const {id} =req.params
       const category=await Category.findByIdAndUpdate(id,{name:name,slug:slugify(name)},{new:true}) //{new:true}=>is required ,it is for the updated value
       res.status(200).send({
        success:true,
        message:'Category Updated',
        category
       })
    }
    catch(error){
        console.log(error)
        res.status(500).send({
            success:false,
            error,
            message:'Error while updating category',
            
        })
    }
}


// get all category
const categoryController=async(req,res)=>{
   try{
     const category=await Category.find ({})
     res.status(200).send({
        success:true,
        message:'All Categories List',
        category
     })
   }
   catch(error){
    console.log(error)
    res.status(500).send({
       success:false,
       error,
       message:'Error while getting all categories'
    })
   }
}



//single category

const singleCategoryController=async (req,res)=>{
   try{
     
      const singlecategory= await Category.findOne({slug:req.params.slug})
      res.status(200).send({
        success:true,
        message:'Get single cateogry item success',
        singlecategory
      })
   }
   catch(error){
    console.log(error)
    res.status(500).send({
        success:false,
        error,
        message:'Error while getting single category'
    })
   }
}


//delete  category

const deleteCategoryController=async(req,res)=>{
    try{
        const{id}=req.params
       await Category.findByIdAndDelete(id)
       res.status(200).send({
        success:true,
        message:'Category deleted successfully'

       })
    }
    catch(error){
        console.log(error)
        res.status(500).send({
            success:true,
            error,
            message:'Error while deleting data'
        })
    }
}
module.exports={createCategoryController,updateCategoryController,categoryController,singleCategoryController,deleteCategoryController}
