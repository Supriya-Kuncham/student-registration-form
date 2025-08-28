const express = require("express");
const bodyParser = require("body-parser");
const multer = require("multer");
const path = require("path");

const app = express();
const port = 3666;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Make uploads folder public
app.use("/uploads", express.static("uploads"));

// Configure Multer storage (saves files with unique names)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // save in uploads folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // unique filename
  }
});
const upload = multer({ storage: storage });

// Handle form submission
app.post("/register", upload.single("photo"), (req, res) => {
  console.log("Form Data Received:");
  console.log("Name:", req.body.name);
  console.log("Email:", req.body.email);
  console.log("Password:", req.body.password);
  console.log("DOB:", req.body.dob);
  console.log("Gender:", req.body.gender);
  console.log("Course:", req.body.course);
  console.log("Skills:", req.body.skills);
  console.log("Phone:", req.body.phone);
  console.log("Bio:", req.body.bio);

  if (req.file) {
    console.log("Photo uploaded:", req.file.originalname);
  }

  res.send("Registration succesful!!");

  });


app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});
