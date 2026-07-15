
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






// function creerServer(){
// 	return new Promise((resolve, reject)=>{

// 		const serverDispo = false

// 		setTimeout(()=>{
// 			if(serverDispo){
// 				resolve('Connexion reussie.');
// 			}else{
// 				reject('Serveur indisponible.')
// 			}
// 		}, 3000)
// 	})
// }

// creerServer()
// 	.then((message)=>console.log(message))
// 	.catch((erreur)=>console.log(erreur))
// 	.finally(()=>console.log('Fin de la tentative'))




// function retirerArgent(solde, montant){

// 	return new Promise((resolve, reject)=>{

// 		setTimeout(()=>{
// 			if(solde >= montant){
// 				resolve("Retrait éffectué.")
// 			}
// 			else{
// 				reject("Solde insuffisant.")
// 			}
// 		}, 2000)
// 	})
// }

// retirerArgent(2000, 5000)
// 	.then((message)=>console.log(message))
// 	.catch((message2)=>console.log(message2))




// function faireLesCourses(){
	
// 	return new Promise((resolve, reject)=>{
// 		setTimeout(()=>{
// 			resolve("Courses terminées.")
// 		}, 2000)
// 	})
// }
// function preparerLesIngredients(){

// 	return new Promise((resolve, reject)=>{
// 		setTimeout(()=>{
// 			resolve("Ingrédients prêts.")
// 		}, 2000)
// 	})
// }
// function cuireLeRepas(){

// 	return new Promise((resolve, reject)=>{
// 		setTimeout(()=>{
// 			resolve("Repas cuit.")
// 		}, 2000)
// 	})
// }
// function servirLeRepas(){

// 	return new Promise((resolve, reject)=>{
// 		setTimeout(()=>{
// 			resolve("Repas servi.")
// 		}, 2000)
// 	})
// }

// faireLesCourses()
// 	.then((message)=>{
// 		console.log(message);
// 		return preparerLesIngredients()
// 	})
// 	.then((message2)=>{
// 		console.log(message2);
// 		return cuireLeRepas()
// 	})
// 	.then((message3)=>{
// 		console.log(message3);
// 		return servirLeRepas()
// 	})
// 	.then((message4)=>{
// 		console.log(message4);
// 		console.log("Bon appétit !");
		
// 	})




function insererCarte(){

	return new Promise((resolve, reject)=>{
		setTimeout(()=>{
			resolve("Carte insérée.");
		}, 2000)
	})
}

function verifierCodePIN(codeCorrect){

	return new Promise((resolve, reject)=>{
		setTimeout(()=>{
			if(codeCorrect === true){
				resolve("Code PIN accepté.")
			}else{
				reject("Code PIN incorrect.")
			}
		}, 2000)
	})
}

function choisirMontant(montant){

	return new Promise((resolve, reject)=>{
		setTimeout(()=>{
			if(montant !== 0 || montant == undefined){
				resolve("Montant sélectionné.")
			}else{
				reject("Veuillez entrer un montant.")
			}
			console.log(montant);
			
		}, 2000)
	})
}

function retirerArgent(){

	return new Promise((resolve, reject)=>{
		setTimeout(()=>{
			resolve("Argent distribué.")
		}, 2000)
	})
}

function ejecterCarte(){

	return new Promise((resolve, reject)=>{
		setTimeout(()=>{
			resolve("Carte éjectée.")
		}, 2000)
	})
}

insererCarte()
	.then((message)=>{
		console.log(message);
		return verifierCodePIN(true)
	})
	.then((message2)=>{
		console.log(message2);
		return choisirMontant(2000)
	})
	.then((message3)=>{
		console.log(message3);
		return retirerArgent()
	})
	.then((message4)=>{
		console.log(message4);
		return ejecterCarte()
	})
	.then((message5)=>{
		console.log(message5);
		console.log("Merci de votre visite.");
		
	})
	.catch((erreur)=>{
		console.log(erreur);
	})
	.catch((erreur2)=>{
		console.log(erreur2);
		
	})
	.finally(()=>console.log("Session Terminée."))











