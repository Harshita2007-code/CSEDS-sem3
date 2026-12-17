
const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = 3000;

// MongoDB connection
const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

app.use(express.json());
app.use(express.static("public"));

let studentsCollection;

// API to save student details
app.post("/save-student", async (req, res) => {
    try {
        const {
            name,
            age,
            email,
            phone,
            course,
            department,
            year
        } = req.body;

        // Validate fields
        if (
            !name || !age || !email || !phone ||
            !course || !department || !year
        ) {
            return res.status(400).json({
                message: "Please fill all the fields."
            });
        }

        const student = {
            name: name.trim(),
            age: Number(age),
            email: email.trim(),
            phone: phone.trim(),
            course,
            department,
            year,
            updatedAt: new Date()
        };

        const result = await studentsCollection.insertOne(student);

        res.status(201).json({
            message: "Student details saved successfully!",
            id: result.insertedId
        });

    } catch (error) {
        console.error("Error saving student:", error);

        res.status(500).json({
            message: "Error saving student details."
        });
    }
});

// Connect to MongoDB
async function startServer() {
    try {
        await client.connect();

        const db = client.db("FSD SEM3");
        studentsCollection = db.collection("StudentDB");

        console.log("MongoDB connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("MongoDB connection error:", error);
    }
}

startServer();
