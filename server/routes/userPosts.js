import { Router } from "express";


import { creatPost} from "../controllers/postcontroller.js";
const router = Router()

router.post("/creat",creatPost)

export default router