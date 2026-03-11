//craete min-express -app\
import exp from "express"
import {UserModel} from "../models/UserModel.js"    

export const UserApp = exp.Router()
//user api routes
UserApp.post("/users",async(req,res)=>{

    //get new user
    const newUser = req.body
    //craete user doc
    const userDoc = new UserModel(newUser)
    await userDoc.save()
    //save new user
    //send res
    res.status(201).json({
        message:"User created successfully",
        payload:userDoc
    })

})

//get user by id
UserApp.get("/users/:id",async(req,res)=>{
    //get user id from req params
    const userId = req.params.id
    //find user by id
    const userDoc = await UserModel.findOne({_id:userId,status:true})
    if(!userDoc){
        return res.status(404).json({message:"User not found"})
    }   
    //send res
    res.status(200).json({
        message:"User fetched successfully",
        payload:userDoc
    })  

})

//read all users
UserApp.get("/users",async(req,res)=>{
    //find all users
    let usersList = await UserModel.find({status:true}) 
    //send res
    res.status(200).json({
        message:"Users fetched successfully",
        payload:usersList
    })
})


//delete user by id
UserApp.delete("/users/:id",async(req,res)=>{
    //get user id from req params
    const userId = req.params.id
    //update user status to false
    const userDoc = await UserModel.findByIdAndUpdate(userId,{status:false},{new:true})
    if(!userDoc){
        return res.status(404).json({message:"User not found"})
    }
    //send res
    res.status(200).json({
        message:"User deleted successfully",
        payload:userDoc
    })

})
    
//update user by id
UserApp.put("/users/:id",async(req,res)=>{
    //get user id from req params
    const userId = req.params.id
    //get updated user data from req body
    const updatedUserData = req.body

    //update user document
    const userDoc = await UserModel.findByIdAndUpdate(userId,updatedUserData,{new:true})
    if(!userDoc){
        return res.status(404).json({message:"User not found"})
    }
    //send res
    res.status(200).json({
        message:"User updated successfully",
        payload:userDoc
    })

})

//activate user by   id
UserApp.patch("/users/:id",async(req,res)=>{
    //get user id from req params
    const userId = req.params.id
    //update user status to true
    const userDoc = await UserModel.findByIdAndUpdate(userId,{status:true},{new:true})                          
    if(!userDoc){
        return res.status(404).json({message:"User not found"})
    }       


    //send res
    res.status(200).json({
        message:"User activated successfully",
        payload:userDoc
    })
})