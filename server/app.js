const express = require('express')
const app = express()

app.get("/health",(req,res)=>{
    res.json({status:'ok'})
})


app.get("/add",(req,res)=>{
    const a = Number(req.query.a);
    const b = Number(req.query.b);
    const result = a + b;
    res.json({
        result : result
    })
})


app.get("/multiply",(req,res)=>{
    const a = Number(req.query.a);
    const b = Number(req.query.b);
    const result = a * b;
    res.json({
        result : result
    })
})
module.exports = app;