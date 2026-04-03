const express = require("express")
const app = express() //server instance create krna


app.get('/',(req,res)=>{
    
    res.send("server connected properllyy")

})

app.get('/about', (req,res)=>{
    res.send("This is about page")
});

app.get('/home', (req,res)=>{
    res.send("this is the home page ")
})

app.listen(3000) //server start krna
