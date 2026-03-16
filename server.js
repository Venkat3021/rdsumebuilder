const express = require("express")
const cors = require("cors")

const connectDB = require("./config/db")

const authRoutes = require("./routes/authRoutes")
const resumeRoutes = require("./routes/resumeRoutes")

const app = express()

app.use(cors())
app.use(express.json())

connectDB()

app.use("/api/auth",authRoutes)
app.use("/api/resume",resumeRoutes)

app.listen(5000,()=>{
 console.log("Server running on port 5000")
})
app.get("/", (req, res) => {
  res.send("Resume Builder Backend Running")
})