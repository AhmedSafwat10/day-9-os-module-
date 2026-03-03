// let http = require("http");

// http.createServer((req,res)=>{
//     res
// })
let os = require('os');

console.log("System Architecture:", os.arch());
console.log("Platform:", os.platform());

console.log("Total Memory:", os.totalmem(), "bytes");
console.log("Free Memory:", os.freemem(), "bytes");

console.log("Hostname:", os.hostname());
console.log("Home Directory:", os.homedir());

console.log("System Uptime:", os.uptime(), "seconds");