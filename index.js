const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, "public")));

//Home route
app.get("/", (req, res) => {
  fs.readdir("./files", (err, chacha) => {
    res.render("index", { files: chacha });
  });
});

//create data route
app.post("/create", (req, res) => {
  fs.writeFile(
    `./files/${req.body.title.split(" ").join("")}.txt`,
    req.body.details,
    (err) => {
      if (err) {
        console.log("error occured");
      } else {
        res.redirect("/"); //redirect to home page
      }
    }
  );
});

//fetch data route
app.get("/readFiles/:routeName", (req, res) => {
  const params = req.params.routeName;
  fs.readFile(`./files/${params}`, "utf-8", (err, data) => {
    res.render("show", { data, params });
  });
});

//fetch edit page route
app.get("/editPage/:routeName", (req, res) => {
  const fileName = req.params.routeName;
  res.render("update", { fileName: fileName });
});

//update fileName route
app.post("/update", (req, res) => {
  const prevousFileName = req.body.prevous;
  const newFileName = req.body.newName;
  fs.rename(
    `./files/${prevousFileName}`,
    `./files/${newFileName.split(" ").join("")}.txt`,
    (err) => {
      if (err) {
        console.log("from updated file name ", err);
      } else {
        res.redirect("/");
      }
    }
  );
});

//delete post route request  for deleting task

app.get("/deleteFile/:fileName", (req, res) => {
  const fileName = req.params.fileName;
  fs.readFile(`./files/${fileName}`, "utf-8", (err, data) => {
    res.render("delete", { fileName, data });
  });
});

//final post request for delete file
app.post("/finalDelete/:fileName", (req, res) => {
  const fileName = req.params.fileName;
  fs.unlink(`./files/${fileName}`, (err) => {
    if (err) {
      console.log("error from deleting file ", err);
    } else {
      res.redirect("/");
    }
  });
});

app.listen(3000);
