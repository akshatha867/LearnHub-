//first request comes fields name,email,password,phone 
//we check whether name is empty
//then email whether it is empty already exixts? regex
//same for phone
//password check whether it is empty and password regex 
//then we create a document in the collection

import { Router } from "express";
import studentRegister from "./studentRegister.js";
import login from "./Login.js";

let router=Router();
router.use("/studentRegister",studentRegister);
router.use("/login",login);


export default router;