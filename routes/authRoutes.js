const express=require('express')
const {registerController,loginController,testController, forgotPasswordController,updateProfileController}=require('../controllers/authController.js')
const {requireSignIn,isAdmin}=require('../middlewares/authMiddleware.js')
//router object
const router=express.Router()

//routing
//Register Routing || Method post

router.post('/register',registerController)


//LOGIN || POST
router.post('/login',loginController)

//Forgot password  || POST
router.post('/forgot-password', forgotPasswordController)

//test routes
router.get('/test',requireSignIn,isAdmin,testController)

//protected routes Auth

router.get('/user-auth',requireSignIn,(req,res)=>{
     res.status(200).send({
        ok:true
     })
})

router.get('/admin-auth',requireSignIn,isAdmin,(req,res)=>{
     res.status(200).send({
        ok:true
     })
})

//update profile
router.put('/profile',requireSignIn,updateProfileController)
module.exports=router;

