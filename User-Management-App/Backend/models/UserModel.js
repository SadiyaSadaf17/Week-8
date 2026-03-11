//craete user schema
import {Schema,model} from "mongoose"
const userSchema = new Schema({
    name:{
        type:String,
        required:[true,"Name is required"]
    },
    email:{
        type:String,
        required:[true,"Email is required"],
        unique:[true,"Email is already exists"]
    },
    dateOfBirth:{
        type:Date,
        required:[true,"Date of birth is required"]
    },
    mobileNumber:{
        type:String,
        required:[true,"Mobile number is required"],
},
status:{
    type:Boolean,
    default:true
}
},
{
    timestamps:true,
    versionKey:false,
    strict:"throw"
})
//craete user model for user schema
export const UserModel = model("users",userSchema)
