const express = require("express")
const blogModel = require("../model/blog.module")
const userModel = require("../model/user.module")
const app = express.Router()

app.post("/create-blog/:userId", async (req, res) => {
    try {
        const data = req.body;
        const userId = req.params.userId;

        if (!data.title || data.title.trim() == "") {
            res.status(400).json({
                status: false,
                message: "Please enter title"
            })
            return;
        }
        if (!data.content || data.content.trim() == "") {
            res.status(400).json({
                status: false,
                message: "Please enter content"
            })
            return;
        }
        if (!data.author || data.author.trim() == "") {
            res.status(400).json({
                status: false,
                message: "Please enter author name"
            })
            return;
        }

        const user = await userModel.findById(userId);

        if (!user) {
            res.status(404).json({
                status: false,
                message: "User not found"
            })
            return;
        }

        const blog = await blogModel.create({
            title: data.title,
            content: data.content,
            author: data.author,
            userId: userId
        })

        res.status(201).json({
            status: true,
            message: "Blog created"
        })
    } catch (err) {
        console.log("error while creating blog", err)

        res.status(500).json({
            status: false,
            message: "server error"
        })
    }
})
app.get("/read-blog", async (req, res) => {
    try {
        const blog = await blogModel.find().populate("userId")

        res.status(200).json({
            blog: blog
        })
    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: "server error"
        })
    }
})
app.get("/read-blog-by-id/:id", async (req, res) => {
    try {
        const blogId = req.params.id
        const blog = await blogModel.findById(blogId).populate("userId")
        if (!blog) {
            res.status(404).json({
                message: "blog not found"
            })
            return;
        }
        res.json({
            message: "read the user",
            blog: blog
        })
    }
    catch (err) {
        console.log(err);
        res.status(500).json({
            message: "server error"
        })
    }
})
app.put("/update-blog/:id", async (req, res) => {
    try {
        const blogId = req.params.id
        const data = req.body
        const blog = await blogModel.findByIdAndUpdate(blogId, data,
            {
                new: true
            }
        )
        if (!blog) {
            res.status(404).json({
                message: "blog not found"
            })
            return;
        }
        res.json({
            message: "blog updated succesfully",
            blog: blog
        })
    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: "server error"
        })
    }
})

app.delete("/delete-blog/:id", async (req, res) => {
    try {
        const blogId = req.params.id
        const blog = await blogModel.findByIdAndDelete(blogId)
        if (!blog) {
            res.status(404).json({
                message: "blog id not found"
            })
            return
        }
        res.json({
            message: "deleted the blog succesfully",
            blog: blog
        })
    } catch (err) {
        console.log(err)
        res.status(500).json({
            message: " server error"
        })
    }
})
module.exports = app