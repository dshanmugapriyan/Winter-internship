const Task=require('../models/Task')

const createTask=async(req,res)=>{
    try{
        const {title,description,priority}=req.body
        const task=await Task.create({title,description,priority})
        res.status(200).json({message:"Task created successfully",data:task})
    } catch (error) {
       res.status(500).json({message:"Internal server error"});
    }
}

const getTasks=async(req,res)=>{
    try{
        const tasks=await Task.find()
        res.status(200).json({data:tasks})
    } catch (error) {
        res.status(500).json({message:"Internal server error"});
    }
}

module.exports={createTask,getTasks}