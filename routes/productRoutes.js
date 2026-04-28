
const express=require('express')
const formidable=require('express-formidable')
const router=express.Router()
const{isAdmin, requireSignIn}=require('../middlewares/authMiddleware')
const {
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
  
} = require('../controllers/productController');


router.post('/create-product',requireSignIn,isAdmin,formidable(),createProductController)


//get All products.

router.get('/get-product',getProductController)

//get Single Products

router.get('/get-product/:slug',getSingleProductController)

//get photo

router.get('/product-photo/:pid',productPhotoController)

//Delete Product
router.delete('/delete-product/:pid',deleteProductController)

//updated product
router.put('/update-product/:pid',requireSignIn,isAdmin,formidable(),updateProductController)

// filter product

router.post('/product-filters',productFiltersController)

//product count
router.get("/product-count", productCountController);

//product per page
router.get("/product-list/:page", productListController);

//search product

router.get('/search/:keyword',searchProductController)

//similar product
router.get('/related-product/:pid/:cid',relatedProductController)

//category wise product
router.get('/product-category/:slug',productCategoryController)

//payments routes
// 1.token == come from brain tree which verify the account of braintree so that we can do that transaction

router.get('/braintree/token',braintreeTokenController)

// 2. payments
router.post('/braintree/payment',requireSignIn,brainTreePaymentController)

module.exports=router



