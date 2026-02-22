const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require('express');
const app = express();
const path = require('path');
const methodOverride = require('method-override');

app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set("views", path.join(__dirname, "/views"));

let connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'delta_app',
});

let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
};

//Home route
app.get('/', (req, res) => {
    let q = "SELECT count(*) FROM user1";
    try {
        connection.query(q, (error, result) => {
            if (error) throw error;
           let count =  (result[0]['count(*)']);
            res.render("home.ejs", { count });
        }); 
    } catch (error) {
        console.log(error);
        res.send("some error occurred");
    }
});

//Show Route
app.get("/user" , (req, res) => {
    let q = "SELECT * FROM user1";

    try {
        connection.query(q, (error, users) => {
          if (error) throw error;
          res.render("user.ejs" , { users });
        }); 
    } catch (error) {
        console.log(error);
        res.send("some error occurred");
    }
});

//Edit Route
app.get("/user/:id/edit" , (req, res) => {
  let { id } = req.params;
  let q = `SELECT * FROM user1 WHERE id = '${id}'`;
  
  try {
    connection.query(q, (error, result) => {
       if (error) throw error;
        res.render("edit.ejs", { user: result[0] });
        }); 
  } catch (error) {
      console.log(error);
      res.send("some error occurred");
  }
});

//Update Route
app.patch("/user/:id" , (req, res) => {
  let { id } = req.params;
  let {password: formPass , username: newUsername} = req.body;
  let q = `SELECT * FROM user1 WHERE id = '${id}'`;
  
  try {
    connection.query(q, (error, result) => {
      if (error) throw error;
      let user = result[0];
      if(formPass != user.password){
        return res.send("Password Incorrect");
      } else {
        let q2 = `UPDATE user1 SET username = '${newUsername}' WHERE id = '${id}'`;
        connection.query(q2, (error, result) => {
          if (error) throw error;
          res.redirect("/user");
        });
      }

      }); 
  } catch (error) {
      console.log(error);
      res.send("some error occurred");
  }
});

app.listen(8080, () => {
  console.log('Server is running on port 8080');
});




