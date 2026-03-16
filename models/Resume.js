const mongoose = require("mongoose")

const resumeSchema = new mongoose.Schema({
  userId:String,
  name:String,
  skills:[String],
  education:String,
  experience:String
})

module.exports = mongoose.model("Resume",resumeSchema)