require('dotenv').config() 
const express = require('express')
const app = express()


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get("/twitter",(req,res)=>{

   res.send("Hemant.com")
})

app.get("/login",(req,res)=>{

   console.log("login ")
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})
