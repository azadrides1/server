const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Connect MongoDB
mongoose.connect("mongodb+srv://Apichk:Apichk11@cluster0.akpavmw.mongodb.net/azadride?retryWrites=true&w=majority&appName=Cluster0", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.log("Mongo error: ", err));

// Schema
const DataSchema = new mongoose.Schema({
    name: String,
    email: String
});

const DataModel = mongoose.model("Data", DataSchema);

// API: Send Data
app.post("/add", async (req, res) => {
    const data = new DataModel(req.body);
    await data.save();
    res.json({ message: "Data saved successfully", data });
});

// API: Get Data
app.get("/get", async (req, res) => {
    const allData = await DataModel.find();
    res.json(allData);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
