
// const verifierAge = (age)=>{
// 	return new Promise((resolve, reject)=>{
		
// 		setTimeout(()=>{
// 			if(age >= 18){
// 				resolve("Accès autorisé")
// 			}else{
// 				reject("Accès refusé")
// 			}
// 		}, 2000)
// 	})
// }

// verifierAge(15)
// .then((reussir)=>console.log(reussir))
// .catch((echouer)=>console.log(echouer))





// function allumerLampe(){
// 	const fonctionne = false

// 	return new Promise((resolve, reject)=>{

// 		if(fonctionne){
// 			setTimeout(()=>{
// 				console.log("La lampe est allumée.");
// 				resolve("La pièce est éclairée.")
// 			}, 2000)
// 		}else{
// 			reject("La lampe est en panne.")
// 		}
// 	})
// }

// allumerLampe()
// 	.then((succes)=>console.log(succes))
// 	.catch((erreur)=>console.log(erreur))




// function preparerCafe(){
// 	return new Promise((resolve, reject)=>{
// 		console.log("Préparation du café...");

// 		setTimeout(()=>{
// 			resolve("Café pret")
// 		}, 2000)
// 	})
// }

// preparerCafe()
// 	.then((message)=>{
// 		console.log(message)
		
// 		"Service du café..."
// 	})
// 	.then((message2)=>{
// 		console.log(message2)

// 	})





// function telechargerFichier(){

// 	return new Promise((resolve, reject)=>{

// 		setTimeout(()=>{
// 			console.log("Téléchargement terminé.");
// 			resolve("Merçi de nous avoir fait confiance. ")
// 		}, 5000)
// 	})
// }

// telechargerFichier()
// 	.then((message)=>{
// 		console.log(message)
// 		return "A bientôt! "
// 	})
// 	.then((message2)=>console.log(message2))




// function preparerCafe(){
	
// 	return new Promise((resolve, reject)=>{

// 		console.log("Préparation du café...");
// 		setTimeout(()=>{
// 			resolve("Café prêt.");
// 		}, 2000)
// 	})
// }

// function servirCafe(){

// 	return new Promise((resolve, reject)=>{
// 		console.log("Service du cafe...");
// 		setTimeout(()=>{
// 			resolve("Bon café.");
			
// 		}, 2000)
// 	})
// }

// preparerCafe()
// 	.then((message)=>{
// 		console.log(message);
// 		return servirCafe()
// 	})
// 	.then((message2)=>console.log(message2))




// function commanderProduit(){
// 	console.log("En attente d'une commande...");
	
// 	return new Promise((resolve, reject)=>{
// 		setTimeout(()=>{
// 			resolve("Commande reçue.")
// 		}, 2000)
// 	})
// }

// function emballerProduit(){
// 	return new Promise((resolve, reject)=>{
// 		setTimeout(()=>{
// 			resolve("Produit emballé.")
// 		}, 2000)
// 	})
// }

// function livrerProduit(){
// 	return new Promise((resolve, reject)=>{
// 		setTimeout(()=>{
// 			resolve("Produit expédié.")
// 		}, 2000)
// 	})
// }

// commanderProduit()
// .then((message)=>{
// 	console.log(message);
// 	return emballerProduit()
// })
// .then((message)=>{
// 	console.log(message);
// 	return livrerProduit()
// })
// .then((message)=>{
// 	console.log(message);
// 	console.log("Livraison terminée.");
// })






function creerServer(){
	return new Promise((resolve, reject)=>{

		const serverDispo = false

		setTimeout(()=>{
			if(serverDispo){
				resolve('Connexion reussie.');
			}else{
				reject('Serveur indisponible.')
			}
		}, 3000)
	})
}

creerServer()
	.then((message)=>console.log(message))
	.catch((erreur)=>console.log(erreur))
	.finally(()=>console.log('Fin de la tentative'))








