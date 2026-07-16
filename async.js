
// function connexionUtilisateur(){
// 	const connexionReussie = false

// 	return new Promise((resolve, reject)=>{
// 		setTimeout(()=>{
// 			if (connexionReussie) {
// 				resolve("Connecté.")
// 			}else{
// 				reject("Erreur de connexion.")
// 			}
// 		}, 2000)
// 	})
// }

// const programme = async()=>{
// 	console.log("Connexion...");

// 	try{
// 		const resultat = await connexionUtilisateur()
// 		console.log(resultat);
// 	}catch(erreur){
// 		console.error(erreur);
// 	}
// 	console.log("fin.");

// }
// programme()





function connexionUtilisateur(){

	return new Promise((resolve, reject)=>{
		console.log("Connexion...");

		setTimeout(()=>{
			resolve("Connecté.")
		}, 2000)
	})
}

function recupererProfil(){

	return new Promise((resolve)=>{
		setTimeout(()=>{
			resolve("Alexandre")
		}, 1000)
	})
}

function recupererMessages(){
	return new Promise((resolve)=>{
		setTimeout(()=>{
			// let messages = "hello"
			let message = ["Bonjour", "Comment va tu?", "Bienvenue sur node.js"]
			resolve(message)
		}, 2000)
	})
}

const resulat = async()=>{
	const connexion = await connexionUtilisateur()
	console.log(connexion);

	const profil = await recupererProfil()
	console.log(`Bienvenue: ${profil}`);

	const messages = await recupererMessages()
	console.log("Vos messages:");
	for (let mes of messages) {
		console.log(`- ${mes}`);
	}

	console.log("Programme terminé.");
}

resulat()










