//1. import json server file
const jsonServer = require("json-server")

//2. create server
const RBServer = jsonServer.create() // Returns an Express server.

// middleware is a function which have ability to break the request reponse cycle.
//5. middleware to parse json format
const middleware = jsonServer.defaults()

//7. set up path to store data
const router = jsonServer.router("db.json")

//6. use middleware
RBServer.use(middleware)
RBServer.use(router)

//3. set port number for the server
const PORT=4000 || process.env.PORT

//4. listen to the rquest from the frontend to resolve the rquest 
RBServer.listen(PORT,()=>{
    console.log(`Server running successfully at port number ${PORT}`);
})

