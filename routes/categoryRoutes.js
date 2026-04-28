const express=require('express')
const { requireSignIn, isAdmin } = require('../middlewares/authMiddleware')
const {
  createCategoryController,
  updateCategoryController,
  categoryController,
  singleCategoryController,
  deleteCategoryController,
} = require('../controllers/categoryController');

const Category = require('../models/categoryModel')


const router=express.Router()

//create category
router.post('/create-category',requireSignIn,isAdmin,createCategoryController)

//update category  == Put method is used for update
router.put('/update-category/:id',requireSignIn,isAdmin,updateCategoryController)

//getAll category
router.get('/get-category',categoryController)

//single category

router.get('/single-category/:slug',singleCategoryController)

//delete categories
router.delete('/delete-category/:id',requireSignIn,isAdmin,deleteCategoryController)
module.exports=router