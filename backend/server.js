require("dotenv").config()
async function start() {
    for (const key of ["MONGO_URI", "JWT_SECRET", "GOOGLE_GENAI_API_KEY"]) {
        if (!process.env[key]) throw new Error(`Missing environment variable: ${key}`)
    }
    await require("./src/config/database")()
    require("./src/app").listen(process.env.PORT || 3000, () => console.log("Server ready"))
}
start().catch(err => { console.error(err.message); process.exit(1) })
