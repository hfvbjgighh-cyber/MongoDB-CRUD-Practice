let express = require('express');
const dbConnection = require('./dbconnection');

let app = express();
app.use(express.json());

let db; // declare globally

// Connect to MongoDB before setting up routes
dbConnection()
  .then((connectedDb) => {
    db = connectedDb;

    // Routes go here AFTER db is ready

    app.get('/readpage', async (_, res) => {
       let studentCollection = db.collection('mySchoolDB');
       let result = await studentCollection.find().toArray();

      res.send({ 
         status: 1,
         message: "students list",
         data: result
       });
    });


    
    app.post('/createpage', async (req, res) => {
      try {
      let page = req.body;
      let studentCollection = db.collection('mySchoolDB');

      // Check if email already exists
      let existing = await studentCollection.findOne({ sEmail: page.sEmail });
      if (existing) {
        return res.send({
        status: 0,
        msg: "Email already exists"
        });
      }

      // Insert to MongoDB
      let insertRes = await studentCollection.insertOne(page);
      let obj = {
        sName: req.body.sName,
        sEmail: req.body.sEmail
      };

      console.log(obj);
      res.send({
        status: 1,
        msg: "Data inserted",
        data: insertRes
      });
      } catch (error) {
      res.status(500).send({ status: 0, message: "DB Error", error });
      }
    });

    app.listen(8000, () => {
      console.log("Server running on port 8000");
    });
  })
  .catch((err) => {
    console.error("Failed to connect to DB", err);
  });
