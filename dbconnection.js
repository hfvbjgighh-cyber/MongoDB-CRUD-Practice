const { MongoClient } = require('mongodb');
let dbConnectionURL = 'mongodb://127.0.0.1:27017';

const client = new MongoClient(dbConnectionURL);


dbConnection=async()=>{
await client.connect();
let db = client.db("NewDb");
return db;


}

module.exports = dbConnection;