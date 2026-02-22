const express = require("express");
const app = express();

// console.dir(app);

let port = 8080;

app.listen(port , () => {
    console.log(`app listening on port ${port}`);
});

app.get("/" , (req ,res) => {
    res.send("hello I'm root");
});

app.get("/:username/:id" , (req ,res) => {
    let {username, id} = req.params;

    let htmlStr = `<h1>Welcome to the page of @${username} </h1>`;
    res.send(htmlStr);
});

app.get("/search" ,(req, res) => {
   let {q} = (req.query);
   if(!q) {
    res.send("<h1>Nothing searched</h1>");
   }
    res.send(`<h1>These are the search results for query : ${q} </h1>`);
});


































// app.use( (req ,res) => {
//     console.log("request received");
    // let code = "<h1>Fruits</h1> <ul><li>Giava</li> <li>Mango </li> </ul> ";
    // res.send(code);
    // res.send( {
    //     fruit: "apple",
    //     color: "red"
    // });
// });



//occured error while runnig this code
// app.get("*" ,(req ,res) => {
//     res.send("this path does not exist");
// });

// app.post("/" ,(req ,res) => {
//     res.send("you sent a post request to root");
// });