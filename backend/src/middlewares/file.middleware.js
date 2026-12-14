const multer = require("multer")


const upload = multer({
    fileFilter(req, file, cb) {
        if (file.mimetype !== "application/pdf") return cb(Object.assign(new Error("Only PDF resumes are supported."), { status: 400 }))
        cb(null, true)
    },
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 3 * 1024 * 1024 // 3MB
    }
})


module.exports = upload