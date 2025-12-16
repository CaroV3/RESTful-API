import express from "express"
import mongoose from "mongoose";
import routes from "./routes/albumRoute.js"


const app = express();

mongoose.connect('mongodb://127.0.0.1:27017/music_collection');

// Middleware voor JSON-gegevens
app.use(express.json());

// Middleware voor www-urlencoded-gegevens
app.use(express.urlencoded({extended: true}));


app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*")
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept")
    next();
});

app.use((req, res, next) => {
    const acceptHeader = req.headers.accept;

    if (acceptHeader && acceptHeader !== "*/*" && !acceptHeader.includes("application/json")) {
        return res.status(406).json({ error: "Not Acceptable - This API only supports 'application/json'" });
    }

    next();
});

app.use("/albums", routes);

app.listen(process.env.EXPRESS_PORT, () => {
    console.log(`Server is listening on port ${process.env.EXPRESS_PORT}`);
});
