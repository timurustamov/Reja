

const httpPackage = require("http");
const mongodb = require("mongodb");




let db;
const connectionString = "mongodb+srv://timrustamovfortasks_db_user:PasswordForDataBaseTimur28@cluster0.pt8lvco.mongodb.net/Reja?retryWrites=true&w=majority"





mongodb.connect(connectionString,{
  useNewUrlParser: true,
  useUnifiedTopology: true}, (err, client)=>{
    if(err) console.log("ERROR on connection MongoDB:", err);
    else{
      console.log("Database (MongoDB) ga Muvaffaqiyatli ulandi");
      
      module.exports = client;

      const app = require("./app.js");
      const server = httpPackage.createServer(app);
      let Port = 3000;
      server.listen( Port, function() {
      console.log( `The server is running sucessfully on port: ${Port}, http://localhost:${Port} `);}  );


    }

  }  );










