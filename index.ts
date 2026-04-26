// sample app for bimble deploy test

import http from "http";

http.createServer((_, res) => {
		res.end("hello world from bimble\n");
}).listen(3000) 
