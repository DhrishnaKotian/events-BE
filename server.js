require("dotenv").config();

let express = require("express");
let cors = require("cors");
let bookingroutes = require("./routes/bookingroutes");

let app = express();
app.use(cors());
app.use(express.json());
app.use("/", bookingroutes);  

let PORT = process.env.PORT || 9000;
app.listen(PORT, () => {
    console.log("Server running on port "+PORT);
});