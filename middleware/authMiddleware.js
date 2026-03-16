const jwt = require("jsonwebtoken")

module.exports = (req,res,next)=>{

 const token = req.headers.authorization

 if(!token){
   return res.status(401).json("Access denied")
 }

 const decoded = jwt.verify(token,"secret123")

 req.user = decoded

 next()
}