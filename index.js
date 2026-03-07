import { app } from "./src/app.js"
import {connectDb , initDB } from "./src/db/index.js"

const PORT = process.env.PORT || 5000

connectDb()
.then(() => initDB())
.then(() => {
    app.listen(PORT ,"0.0.0.0", () => {
    console.log(`server is running at : ${PORT}`)
    })
})
.catch((error) => {
    console.log("Connection Failed : " , error)
})



