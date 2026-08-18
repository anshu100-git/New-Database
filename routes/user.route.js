const express = require("express")
const app = express.Router()
const userModel = require("../model/user.module")
const bcrypt = require("bcrypt")

const jwt = require("jsonwebtoken")
const auth = require("../middlewares/auth.middleware")

app.post("/create-user", async (req, res) => {
    try {
        const data = req.body
        if (!data.name || data.name.trim() == "") {
            res.status(400).json({
                message: "Please enter correct name"
            })
            return
        }
        if (!data.email || data.email.trim() == "") {
            res.status(400).json({
                message: "Please enter correct email"
            })
            return
        }
        if (!data.password || data.password.trim() == "") {
            res.status(400).json({
                message: "Please enter correct password"
            })
            return
        }
        const encryptpassword = await bcrypt.hash(data.password, 10)
        data.password = encryptpassword

        const user = await userModel.create(data)
        res.json({
            message: "created user successfully",
            user: user
        })

    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: "server error"
        })
    }
})
app.post("/login-user", async (req, res) => {
    try {
        const data = req.body

        if (!data.email || !data.password) {
            res.status(400).json({
                message: "Please enter your requirements"
            })
            return
        }

        const user = await userModel.findOne({
            email: data.email
        })
        if (!user) {
            res.status(404).json({
                message: "user not found"
            })
            return
        }


        const same_password = await bcrypt.compare(data.password
            , user.password)
        if (!same_password) {
            res.status(400).json({
                message: "user does not match"
            })
            return
        }
        const token = jwt.sign({ user: user.id }, process.env.JWT_SECRET, { expiresIn: "7d" })
        res.json({
            message: "login successfully",
            user: user,
            token: token
        })

    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: "server error"
        })
    }
})
app.get("/read-user", auth, async (req, res) => {
    try {
        const user = await userModel.find()
        res.json({
            message: "reading user",
            user: user
        })
    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "server error"
        })
    }
})
app.get("/read-user/:id", auth, async (req, res) => {
    try {
        const obj = req.user;
        const userId = req.params.id
        const user = await userModel.findById(userId)

        if (!user) {
            res.status(404).json({
                message: "user not found"
            })
            return;
        }

        if (obj.user != user.id) {
            res.status(401).json({
                message: "token is not verfiyed",
                user: user
            })
        }
        else {
            res.json({
                message: "reading user by id",
                user: user
            })
        }
    }
    catch (err) {
        console.log(err);
        res.status(500).json({
            message: "server error"
        })
    }
})

app.put("/update-user/:id", async (req, res) => {
    try {
        const userId = req.params.id
        const data = req.body
        const user = await userModel.findByIdAndUpdate(userId, data,
            {
                new: true
            }
        )
        if (!user) {
            res.status(404).json({
                message: "user not found"
            })
            return;
        }
        res.json({
            message: "updated the user successfully",
            user: user
        })
    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: "server error"
        })
    }
})

app.delete("/delete-user/:id", async (req, res) => {
    try {
        const userId = req.params.id
        const user = await userModel.findByIdAndDelete(userId)
        if (!user) {
            res.status(404).json({
                message: "user not found"
            })
            return
        }
        res.json({
            message: "deleted the user successfully",
            user: user
        })
    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: " server error"
        })
    }
})
module.exports = app
