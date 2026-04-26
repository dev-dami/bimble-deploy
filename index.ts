// sample app for bimble deploy test

const http = require ("http")

http.createServer((_, res) => {
	res.end("helo world from bimble\n");
}).listen(3000) 
