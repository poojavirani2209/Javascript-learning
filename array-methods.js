let numberArray = [1,2,3,4,5];

//CUSTOM MAP
console.log(numberArray.map((item)=>{
    return {val:item};
}));

Array.prototype.customMap = customMap;

function customMap(callback){
    let newArr=[];
    this.forEach(element => {
            newArr.push(callback(element));
    });
    return newArr;
}

console.log(numberArray.customMap((item)=>{
    return {val:item};
}));

//CUSTOM FIND

console.log(numberArray.find((item)=>{return item==3}))

function customFind(callback){
    for(let i = 0;i<this.length;i++){
        if(callback(this[i])){
           return this[i];
        }
    }
}
Array.prototype.customFind = customFind

console.log(numberArray.customFind((item)=>{return item==3}))
