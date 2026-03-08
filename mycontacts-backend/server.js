const dotenv = require("dotenv").config();
const express = require("express");
const errorhandler = require("./middlewares/errorhandler");
const connectDb = require("./config/dbConnection");
const app = express()
connectDb();

const port = process.env.PORT || 5000;
app.use(express.json());


app.use("/api/contacts", require("./routes/contactRoutes"));
app.use("/api/users", require("./routes/userRoutes"))
app.use(errorhandler)


app.listen(port,  () => {
    console.log(`Server is runnning on port ${port}`)
});