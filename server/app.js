const express = require('express')
const app = express()

app.get("/health",(req,res)=>{
    res.json({status:'ok'})
})


app.get("/add",(req,res)=>{
    const a = Number(req.query.a);
    const b = Number(req.query.b);
    if (req.query.a === undefined || req.query.b === undefined || isNaN(a) || isNaN(b)) {
        return res.status(400).json({ error: "a and b must be numbers" });
    }
    const result = a + b;
    res.json({
        result : result
    })
})


app.get("/multiply",(req,res)=>{
    const a = Number(req.query.a);
    const b = Number(req.query.b);
    if (req.query.a === undefined || req.query.b === undefined || isNaN(a) || isNaN(b)) {
        return res.status(400).json({ error: "a and b must be numbers" });
    }
    const result = a * b;
    res.json({
        result : result
    })
})
module.exports = app;