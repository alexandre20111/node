
const http = require('http');
const fs = require('fs');
const uuid = require('uuid');

const server  = http.createServer((req, res)=>{
    console.log(uuid.v4());
    

    res.setHeader("content-type", "text/html")
    
    res.write("<a href='/'>Accueil</a>")
    res.write("<a href='/about'>About</a>")
    res.write("<a href='/contact'>Contact</a>")
    let file = ""

    if(req.url === "/"){
        file = "./dossier/index.html"
    }else if(req.url === "/about"){
        file = "./dossier/about.html"
    }else if(req.url === "/contact"){
        file = "./dossier/contact.html"
    }

    // Lecture
    fs.readFile(file, (er, data)=>{
        if(er){
            console.log(`AlexError ${er}`);
            
        }else{
            res.write(data)
            res.end()
            // console.log(data.toString());
            
        }
    })
    
})

server.listen(3000, ()=>{
    console.log("Serveur demarer sur le port 3000 avec succes!");
    
})






