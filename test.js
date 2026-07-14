const maPromesse = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("toto");
  }, 60000);
});

maPromesse
//   .then(gestionnaireSuccesA, gestionnaireEchecA)
//   .then(gestionnaireSuccesB, gestionnaireEchecB)
//   .then(gestionnaireSuccesC, gestionnaireEchecC);
    .then((ok)=>{
        console.log(ok);
        
    })