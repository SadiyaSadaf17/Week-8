import exp from "express"
import {config} from "dotenv"
import {connect} from "mongoose"
import {UserApp} from "./APIs/UserApi.js"
import cors from "cors"
config()
const app = exp()
//craete http server
//add body parser middleware
app.use(exp.json())
app.use(cors({
    origin:["http://localhost:5173", "http://localhost:5174"]
}))
//forward req to user api if path starts with user-api
app.use("/user-api",UserApp)
//connect to DB


async function connectDB(){
    try{
        await connect(process.env.DBURL)
        console.log("Database connected successfully")
        app.listen(process.env.PORT,()=>{
            console.log("Server is running on port",process.env.PORT)
        })
    }
    catch(err){
        console.log("Error connecting to database",err)
    }
}
connectDB()
//error handling middleware
app.use((err, req, res, next) => {
  // Mongoose validation error
  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation failed",
      errors: err.errors,
    });
  }
  // Invalid ObjectId
  if (err.name === "CastError") {
    return res.status(400).json({
      message: "Invalid ID format",
    });
  }
  // Duplicate key
  if (err.code === 11000) {
    return res.status(409).json({
      message: "Duplicate field value",
    });
  }
  res.status(500).json({
    message: "Internal Server Error",
  });
});
