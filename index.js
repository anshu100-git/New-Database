const express = require("express")
const app = express()
const mongoose = require("mongoose")
const userRoute = require("./routes/user.route")
const blogRoute = require("./routes/blog.route")
require("dotenv").config()
app.use(express.json())
const dns = require('dns');

dns.setServers(['1.1.1.1', '8.8.8.8']);


mongoose.connect(process.env.CONNECTION_STRING)
    .then(() => {
        console.log('Database connected')
    })
    .catch((err) => {
        console.log(err)
    })
const port = process.env.PORT

app.use("/users", userRoute)
app.use("/blogs", blogRoute)

app.listen(port, () => {
    console.log("Server started on port 3000")
})