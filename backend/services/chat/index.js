import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/db.js";
import router from "./routes/chat.routes.js";
dotenv.config()

const port = process.env.PORT

const app = express();

app.use(express.json());

app.use("/",router)
app.get("/",(req,res)=>{
    res.json({message:"chat service is running"})
})

const startServer = async () => {
    await connectDb()

    app.listen(port,()=>{
        console.log(`chat service is running on port ${port}`)
    })
}

startServer().catch((error) => {
    console.error("chat service failed to start:", error.message)
    process.exit(1)
})