
let stocks = {
    fruits : ["Strawberry", "Grapes", "Banana", "Apple"],
    liquid : ["water", "ice"],
    holder : ["cone", "cup", "stick"],
    toppings : ["chocolate", "panuts"]
}

function order(fruit_name){
	return new Promise((resolve)=>{

		resolve(
			setTimeout(()=>{
				console.log(`${stocks.fruits[fruit_name]} was selected`);
			}, 2000)
		)
	}) 
}


function production(operation, time){
	
	return new Promise((resolve)=>{
		setTimeout(()=>{
			let log = resolve(operation)
			console.log(message);
			
		}, time)
	})
}
	
order(0)
.then((reussie)=>{
	console.log(reussie)

	return production("hello zorld", 5000)
})
.then((message)=>{
})



