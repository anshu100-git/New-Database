    const jwt = require("jsonwebtoken")
const userModel = require("../model/user.module")

const auth = async (req, res, next) => {
    try {
        const token = req.header("Authorization")
        if (!token) {
            return res.status(404).json({
                status: false,
                message: "token not found"
            })
        }

        console.log(token)

        const verifytoken = jwt.verify(token,  process.env.JWT_SECRET)

        req.user = verifytoken
        
        console.log(verifytoken)
        next()
    } catch (err) {
console.log(err)
        res.status(500).json({
            message: "server error"
        })
    }
}
module.exports = auth