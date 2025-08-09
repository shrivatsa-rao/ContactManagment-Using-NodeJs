const express = require("express");
const connectdb = require("./config/dbConnection");
const dotenv = require("dotenv").config();

const app = express();
const port = process.env.PORT || 5001;
connectdb()


app.use(express.json());

app.use("/api/contacts", require("./routes/contactroutes"));
app.use("/api/user", require("./routes/userroutes"));


app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});