
//currying
// function add(a) {
//     return function (b) {
//         return function (c) {
//             return a + b + c;
//         };
//     };
// }

// console.log(add(10)(20)(30));


//Memoization

// function memoize(fn){
//         const cache ={};
//         return function (x,y){
//             const key = `${x},${y}`;
//             if(cache[key]){
//                 console.log('from cache');
//                 return cache[key];
//             }
//             const res = fn(x,y);
//             cache[key] = res;
//             return res;
//         }
// }
// const add = memoize(function(x,y){
//     return x+y;
// });
// console.log(add(1,2));

//fibbonacci using memoization

function memoize(fn) {
    const cache = {};

    return function (n) {
        if (cache[n] !== undefined) {
            console.log("From cache");
            return cache[n];
        }
        const result = fn(n);
        cache[n] = result;
        return result;
    };
}
const fibonacci = memoize(function fib(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
});

console.log(fibonacci(10)); 
