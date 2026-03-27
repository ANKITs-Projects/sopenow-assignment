require("dotenv").config({path: './.env'})
const cors = require("cors");
const express = require("express")

const router = require("./routes/route")


const app = express()

app.use(cors())
app.use('/api', router)


app.use((req, res) => {
    res.status(404).send({
        message : 'Route not found',
        success : false
    })
})

const port  = process.env.PORT 

app.listen(port, () => {
    console.log(`Server is started at PORT: ${port}`)
})
