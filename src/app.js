import express from "express"

const app = express();

app.use(express.json());


app.get('/health' , (req,res) => {
    res.json({
        message: "Sever is running",
        uptime: process.uptime()
    })
})


export {app}
