const express = require('express');
const app = express()

app.get("/", (req, res)=>{
    res.sendFile("./dossier/index.html", {root: __dirname})
})

app.listen(3000)




