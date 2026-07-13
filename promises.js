
let stocks = {
    fruits : ["Strawberry", "Grapes", "Banana", "Apple"],
    liquid : ["water", "ice"],
    holder : ["cone", "cup", "stick"],
    toppings : ["chocolate", "panuts"]
}

function order(){
	return new Promise((resolve, reject)=>{

		setTimeout(()=>{
        	console.log(`${stocks.fruits[fruit_name]} was selected`);
    	}, 2000)

	}) 
}

function production(etape, duree){
	
}