import jwt from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config()

const auth = async (req,res,next) =>{
    console.log(req.headers["authorization"]?.split(" ")[1]);

    // console.log(token);

    if(!token){
        res.status(403).json({
            success:false,
            message:"No token provided"
        })
    }
    
}




export default auth







