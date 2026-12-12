const express = require('express')

const app = new express();
const PORT = 3000;

app.get('/',(req,res)=>{
    res.status(200).json({
        version:'v4',
        data:'container is healthy'
    })
})


app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
})