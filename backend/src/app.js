const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express()

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true
}))

/* require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")


/* using all the routes here */
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)



app.get("/api/health", (req, res) => res.json({ status: "ok" }))
app.use((err, req, res, next) => {
    if (res.headersSent) return next(err)
    console.error(err.message)
    const status = err.code === "LIMIT_FILE_SIZE" ? 413 : err.name === "MulterError" || err.name === "CastError" ? 400 : err.code === 11000 ? 409 : err.status === 400 ? 400 : 500
    res.status(status).json({ message: status === 413 ? "Resume must be at most 3 MB." : status === 409 ? "Account already exists." : status === 400 ? "Invalid request or unsupported file." : "Request failed. Check server configuration and logs." })
})
module.exports = app