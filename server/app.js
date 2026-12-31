
import express from 'express';
import connectDB from './config/db.js';
import userRoutes from "./routes/userRoutes.js"
import userPosts from "./routes/userPosts.js"
import  auth from "./middleware/auth.js";
import cors from "cors"
const app = express()
const port = 5000

import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);


connectDB()

app.use(cors(
    [
        "http://localhost:5173/",
        "http://localhost:3000/",
    ]
))




app.use(express.json())
app.use("/auth", userRoutes)
app.use("/post",auth, userPosts)
// /auth/signup
// /auth/login
// /auth/logout

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})