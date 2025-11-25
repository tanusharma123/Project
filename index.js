require('dotenv').config()

const express = require('express')

const app = express()



const port =3000;

app.get('/', (req,res )=>{
   res.send("Heloo")
    
})

app.listen(process.env.PORT,()=>{
    console.log(`port running on ${port}`);
})

app.get('/login', (req,res)=>{
    res.send('<h1>Send </h1>')
})
