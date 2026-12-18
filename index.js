import express from "express"
import mongoose from "mongoose"
import "dotenv/config"
const app = express()
const port = 3000
app.use(express.json())

import dns from "dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);



mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error);
    });



// schema 

const studentSchema = new mongoose.Schema(
    {
        name: String,
        age: Number,
        class: Number,
        course: String,
        Id: Number
    }
)

// models 



const students = mongoose.model("school_management" , studentSchema )


// create 
app.post("/create" ,async (req , res) => {

    const new_std = await product.create(req.body)
    res.json(new_std)
})


// get 

app.get("/students" , async (req , res) => {
    const getting_std = await product.find()
    res.json(getting_std)
})






app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})