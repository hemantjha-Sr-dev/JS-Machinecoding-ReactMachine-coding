//  Implement Array.prototype.map

Array.prototype.mymap = function(callback){
    const result = [];
    const arr = this;

    for(let i = 0 ; i < arr.length ; i++){
        result.push(callback(arr[i] , i , arr))
    }
    return result;
};

const array = [1,2, ,4,5]
const results = array.mymap((item) => item * 2)
console.log(results)