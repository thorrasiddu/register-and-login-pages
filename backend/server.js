const express=require('express');
require('dotenv').config();
const {MongoClient}=require('mongodb');
const jwt=require('jsonwebtoken');
const bcrypt=require('bcrypt');
const app=express();
const cors=require('cors');
app.use(cors());
app.use(express.json());
const port=3000;
const client=new MongoClient(process.env.mongo_uri);
async function main(){
    try{
    await client.connect();
    console.log("connected to database");
    const db=client.db("login_register");
    const users=db.collection("users");
    app.post("/register",async (req,res)=>{
        const {username,email,password}=req.body;
        const is_validuser=await users.findOne({username:username});
        const is_validemail=await users.findOne({email:email});
        if(is_validuser){
            return res.status(409).send("username is already exist");
        }
        if(is_validemail){
            return res.status(409).send("email already exist");
        }
        const hashpass=await bcrypt.hash(password,10);
        const user={
            username:username,
            email:email,
            password:hashpass
        }
        await users.insertOne(user);
        res.status(201).send("User registered successfully");
    });
    function authenticateToken(req,res,next){
        const authHeader=req.headers['authorization'];
        const token=authHeader && authHeader.split(' ')[1];
        if(!token){
            return res.status(401).send("Access denied");
        }
        jwt.verify(token,process.env.jsonwebtoken_secret,(err,user)=>{
            if(err){
                return res.status(403).send("Invalid token");
            }
        
            req.user=user;
            next();
        });
    }
    app.post("/login",async (req,res)=>{
        const {username,password}=req.body;
        const user=await users.findOne({username:username});
    
        if(!user){
            return res.status(401).send("Invalid username or password");
        }
        const is_validpass= await bcrypt.compare(password,user.password);
        if(!is_validpass){
            return res.status(401).json("Invalid username or password");
        }
       
        const token=jwt.sign({username:username},process.env.jsonwebtoken_secret,{expiresIn:"1h"});
        res.send({token:token,
            message:"Login successful"});
});
  
    app.get("/profile",authenticateToken,async (req,res)=>{
        const username=req.user.username;
        const user=await users.findOne({username:username});
        res.status(200).json(user);
    });
    // app.delete("/users/:id",async (req,res)=>{
    //     const userId=req.params.id;
    //     await users.deleteOne({_id:new require('mongodb').ObjectId(userId)});
    //     res.status(200).send("User deleted successfully");
    // });
    // app.put("/users/:id",async (req,res)=>{
    //     const userId=req.params.id;
    //     const updatedUser=req.body;
    //     await users.updateOne({ _id: new require('mongodb').ObjectId(userId)},{$set:updatedUser});
    //     res.status(200).send("User updated successfully");
    // });
    app.listen(port,()=>{
        console.log("server is runnning on port "+port);
    });

}
 catch(err){
    console.log(err);
}
}
main();

