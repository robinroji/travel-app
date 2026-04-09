const express = require ('express')
const app = express()
const userModel = require('../Model/userModel')
const bcrypt = require('bcrypt')


const securePassword = async(password)=>{
    try {
        
        const hashedPass = await bcrypt.hash(password,10)
        return hashedPass

    } catch (error) {
        console.log(error.message)
    }
}



const base = async (req,res)=>{
    res.send('success')
}

const register = async (req,res)=>{
    try {
        const sPass =await securePassword(req.body.password)

        const newUser = new userModel({
            name:req.body.name,
            email:req.body.email,
            password:sPass,
            rePassword:req.body.rePassword

        })

        const uniqueEmail = await userModel.findOne({email:req.body.email})
        console.log('the email is ',uniqueEmail)
        if(uniqueEmail){
            res.json(false)
        }else if(req.body.password!==req.body.rePassword) {
           res.json({
            message:'check passwords',
            success:false
           })
        }else{
             await newUser.save()
            res.json(true)
        }

        

        console.log('eerreerr',req.body)



    } catch (error) {
        console.log('error is',error.message)
        res.json({message:'backend error',
                  success:false 
        })
    }
}


const login = async(req,res)=>{ 
try {
    console.log('entered  into the post login route',req.body )
    if(req.body.loginData.email=='' || req.body.loginData.password=='')res.json(false)
    const findEmail = await userModel.findOne({email:req.body.loginData.email})
    console.log(findEmail )

    if(findEmail){
        const pass= await bcrypt.compare(req.body.loginData.password,findEmail.password)

        if(pass){
            const user = await userModel.findOne({email:req.body.loginData.email})

            res.status(200).json({
                success:true,
                user:user
            })
            console.log('password match',user)
            
        }else{
            res.status(404).json({
                success:false,
                message:'invalid credential'
            })
            console.log('not find',pass)
        }
    }
   
    
} catch (error) {
    console.log(error.message)
}
}

module.exports = {
    base,
    register,
    login
}

