const mongoose = require("mongoose")
const User = require("./user.module")
const blogSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true

    },
    content: {
        type: String,
        required:true

    },
    author: {
        type: String,
        required: true
    },
    userId: {
        type: mongoose.Types.ObjectId,
        ref: "User"
    }

})
const Blog = mongoose.model("Blog", blogSchema)

module.exports = Blog