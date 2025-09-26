const express = require('express')
    // const connectDB = require('./db/connect')
const app = express()
const axios = require('axios')

require('dotenv').config()

// const url = process.env.MONGO_URI
const port = process.env.PORT || 3000
app.use(express.static('./frontEnd'))
app.use(express.json())
const apiKey = process.env.API
app.get('/weather/:city', async(req, res) => {
    const city = req.params.city
        // return res.send("hello world")
    try {
        const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)

        const data = response.data
        res.status(200).json(data)
    } catch (error) {
        console.log(error);
    }

})

app.listen(port, () => console.log('port listing on', port))