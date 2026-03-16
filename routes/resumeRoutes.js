const express = require("express")
const router = express.Router()

const Resume = require("../models/Resume")
const auth = require("../middleware/authMiddleware")

router.post("/create",auth,async(req,res)=>{

 const resume = await Resume.create({
   ...req.body,
   userId:req.user.id
 })

 res.json(resume)
})

router.get("/my",auth,async(req,res)=>{

 const resumes = await Resume.find({userId:req.user.id})

 res.json(resumes)
})

module.exports = router