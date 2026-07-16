
const http = require('http');

const server = http.createServer((req, res)=>{
	
	if(req.url === "/" && req.method === "GET"){
		res.write("Bienvenue sur mon site Node.js");

	}else if(req.url === "/utilisateurs" && req.method === "POST"){
		res.write("Utilisateur créé");

	}else if(req.url === "/utilisateurs" && req.method === "DELETE"){
		res.write("Utilisateur supprimé");

	}else{
		res.write("Route inconnue")
	}

	res.end()
})

server.listen(3000, ()=>{
	console.log("Accedez au serveur sur http://localhost:3000");
	
})



