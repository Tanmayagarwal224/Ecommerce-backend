
const ProductsSchema = require("../models/productModel")
const Category=require('../models/categoryModel')
const fs=require('fs')
const slugify=require('slugify')
//import braintree from 'braintree'

//payment gateway

// var gateway=new braintree.BraintreeGateway({
//   environment:braintree.Environment.Sandbox,
//   merchantId:process.env.BRAINTREE_MERCHANT_ID,
//   publicKey:process.env.BRAINTREE_PUBLIC_KEY,
//   privateKey:process.env.BRAINTREE_PRIVATE_KEY,
// })

const createProductController=async(req,res)=>{
    try{
        const {name,slug,description,price,category,quantity,shipping}=req.fields  //due to the images
        const {photo}=req.files

        //validation
        switch(true){
            case !name:
                return res.status(500).send({
                    error:'Name is required'
                })

    


                 case !description:
                return res.status(500).send({
                    error:'description is required'
                })

                 case !price:
                return res.status(500).send({
                    error:'price is required'
                })

                 case !category:
                return res.status(500).send({
                    error:'category is required'
                })

                 case !quantity:
                return res.status(500).send({
                    error:'quantity is required'
                })

                case photo && photo.size>100000:
                   return res.status(500).send({
                    error:'photo is required and should be less than 1 MB' 
                })     
        }
       const products=new ProductsSchema({...req.fields,slug:slugify(name)})
       if(photo){
           products.photo.data=fs.readFileSync(photo.path)
           products.photo.contentType=photo.type

       }

       await products.save()
       res.status(201).send({
        success:true,
        message:'Product Created Successfully',
        products,
       })
    }
    catch(error){
       console.log(error) 
       res.status(500).send({
          success:false,
          error,
          message:'Error in creating product'
       })
    }
}




// get all products



const getProductController=async(req,res)=>{
    try{
      const products=await ProductsSchema.find({}).populate('category').select("-photo").limit(12).sort({createdAt:-1})
      res.status(200).send({
        success:true,
         total:products.length,
        message:'All products',
        products,
       
      })
    }
    catch(error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error in get product',
            error:error.message
        })
    }
}


//get single controller

const getSingleProductController=async(req,res)=>{
    try{
        const product=await ProductsSchema.findOne({slug:req.params.slug}).select("-photo").populate("category")
        res.status(200).send({
            success:true,
            message:'single-product fetched',
            product
        })
    }
    catch(error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error while getting single product'
        })
    }
}


//get photo

 const productPhotoController = async (req, res) => {
  try {
    const product = await ProductsSchema.findById(req.params.pid).select("photo");
    if (product.photo.data) {
      res.set("Content-type", product.photo.contentType);
      return res.status(200).send(product.photo.data);
    }
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Erorr while getting photo",
      error,
    });
  }
};


//delete controller

const deleteProductController=async(req,res)=>{
    try{
       await ProductsSchema.findByIdAndDelete(req.params.pid).select("-photo")
       res.status(200).send({
        success:true,
        message:'Product Deleted Successfully'
       })
    }
    catch(error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error while delete product',
            error
        })
    }
}


//update controller

const updateProductController=async(req,res)=>{
    try{
        const {name,slug,description,price,category,quantity,shipping}=req.fields  //due to the images
        const {photo}=req.files

        //validation
        switch(true){
            case !name:
                return res.status(500).send({
                    error:'Name is required'
                })

    


                 case !description:
                return res.status(500).send({
                    error:'description is required'
                })

                 case !price:
                return res.status(500).send({
                    error:'price is required'
                })

                 case !category:
                return res.status(500).send({
                    error:'category is required'
                })

                 case !quantity:
                return res.status(500).send({
                    error:'quantity is required'
                })

                case photo && photo.size>100000:
                   return res.status(500).send({
                    error:'photo is required and should be less than 1 MB' 
                })     
        }
       const products=await ProductsSchema.findByIdAndUpdate(req.params.pid,
        {...req.fields,slug:slugify(name)},{new:true}
       )
       if(photo){
           products.photo.data=fs.readFileSync(photo.path)
           products.photo.contentType=photo.type

       }

       await products.save()
       res.status(201).send({
        success:true,
        message:'Product updated Successfully',
        products,
       })
    }
    catch(error){
       console.log(error) 
       res.status(500).send({
          success:false,
          error,
          message:'Error in updating product'
       })
    }
}


const productFiltersController=async(req,res)=>{
    try{
       const {checked,radio}= req.body
       let args={}
       if( checked.length >0) args.category=checked
       if(radio.length) args.price={$gte:radio[0],$lte:radio[1]}
       const products=await ProductsSchema.find(args)
       res.status(200).send({
          success:true,
          products
       })
    }
    catch(error){
        console.log(error)
        res.status(500).send({
             success:false,
             message:'Error while Filtering Products',
             error
        })
    }
    

}

// product count
 const productCountController = async (req, res) => {
  try {
    const total = await ProductsSchema.find({}).estimatedDocumentCount();
    res.status(200).send({
      success: true,
      total,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({
      message: "Error in product count",
      error,
      success: false,
    });
  }
};


// product list base on page
 const productListController = async (req, res) => {
  try {
    const perPage = 2;
    const page = req.params.page ? req.params.page : 1;
    const products = await ProductsSchema
      .find({})
      .select("-photo")
      .skip((page - 1) * perPage)
      .limit(perPage)
      .sort({ createdAt: -1 });
    res.status(200).send({
      success: true,
      products,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({
      success: false,
      message: "error in per page ctrl",
      error,
    });
  }
};

//search product
const searchProductController=async (req,res)=>{
      try{
        const {keyword}=req.params
        const results=await ProductsSchema.find({
          $or:[
            {name:{$regex :keyword,$options:'i'}}, // options i =case insensitive
             {description:{$regex :keyword,$options:'i'}}
          ]
        }).select("-photo")
        res.json(results)
      }
      catch(error){
        console.log(error)
        res.status(400).send({
          success:false,
          message:'Error while searching a product',
          error
        })
      }
}

//similar products

const relatedProductController=async(req,res)=>{
  try{
     const{pid,cid}=req.params
     const products=await ProductsSchema.find({
        category:cid,
        _id:{$ne:pid}

     }).select("-photo").limit(3).populate("category")
       res.status(200).send({
        success:true,
        products
       })
  }
  catch(error){
    console.log(error)
    res.status(400).send({
      success:false,
      message:'Error while getting related product',
      error
    })
  }
}


// get product by category

const productCategoryController=async(req,res)=>{
    try{
         const category=await Category.findOne({slug:req.params.slug})
         const products=await ProductsSchema.find({category}).populate('category') 
         res.status(200).send({
          success:true,
          category,
          products
         })
    }
    catch(error){
      console.log(error)
      res.status(400).send({
        success:false,
        error,
        message:'Error while Getting products'
      })
    }
}

//payment gateway api
// 1.token
const braintreeTokenController=async (req,res)=>{
   try{
      gateway.clientToken.generate({},function(err,response){
         if(err){
          res.status(500).send(err)
         }
         else{
          res.send(response)
         }
      })
   }
   catch(error){
    console.log(error)
   }
}
// 2.payment
const brainTreePaymentController= async(req,res)=>{
   try{
       const {cart,nonce}=req.body
       let total=0
       cart.map((i)=>{total +=i.price
        
       })
   }
   catch(error){
    console.log(error)
   }  
}

module.exports = {
  createProductController,
  getProductController,
  getSingleProductController,
  productPhotoController,
  deleteProductController,
  updateProductController,
  productFiltersController,
  productCountController,
  productListController,
  searchProductController,
  relatedProductController,
  productCategoryController,
  braintreeTokenController,
  brainTreePaymentController
};



