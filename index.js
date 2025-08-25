const express = require("express");
const app = express();
const port = 8050;
const bodyParser = require('body-parser');
const cors = require("cors")
require("./dbConfigure.js");
require("./middleware/sessionCleaner.js")




app.use(cors({
    origin: [
        "http://192.168.100.34:5173",
        "http://localhost:5173",
        "http://192.168.100.34:3000"
        
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})
app.use(bodyParser.json());




const fileRoute = require("./routes/file.Route.js");
const userRoute = require("./routes/user.Route.js");
const productRoute = require("./routes/product.Route.js")
const clientRoutes = require("./routes/client.Route.js")
app.use('/', fileRoute);
app.use('/', userRoute);
app.use('/', productRoute);
app.use('/', clientRoutes)