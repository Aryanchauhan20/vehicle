const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/vehicleRental")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

const vehicleSchema = new mongoose.Schema({
    name: String,
    rentPerDay: Number,
    days: Number,
    totalAmount: Number
});

const Vehicle = mongoose.model("Vehicle", vehicleSchema);


// INSERT VEHICLE
app.post("/add", async (req, res) => {

    const { name, rentPerDay, days } = req.body;

    const totalAmount = rentPerDay * days;

    const vehicle = new Vehicle({
        name,
        rentPerDay,
        days,
        totalAmount
    });

    await vehicle.save();

    res.send("Vehicle Added Successfully");
});


// VIEW ALL VEHICLES
app.get("/vehicles", async (req, res) => {

    const vehicles = await Vehicle.find();

    res.json(vehicles);
});


// DELETE VEHICLE
app.delete("/delete/:id", async (req, res) => {

    await Vehicle.findByIdAndDelete(req.params.id);

    res.send("Vehicle Deleted");
});

app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});

//open postman and type http://localhost:3000/add
//select POST method and in body select raw and JSON format and add below data{
 // "name": "Honda City",
 // "rentPerDay": 2000,
 // "days": 3
//} Then GET methd use karke http://localhost:3000/vehicles
//DELETE karne ko http://localhost:3000/delete/id