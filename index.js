const mongoose = require('mongoose');
const MONGO_URI = process.env.MONGO_URI;
const PersonSchema = new mongoose.Schema({
name: {
type: String,
required: true
},
age: Number,
gender: String,
salary: Number
});
const Person = mongoose.model(
'modelname',
PersonSchema,
'personCollection'
);
// Function to insert one document
async function insertOne() {
const doc1 = new Person({
name: 'Badrujama',
age: 23,
gender: 'Male',
salary: 1000000
});
const savedDoc = await doc1.save();
console.log('One document inserted');
console.log(savedDoc);
}

async function main() {
 try {
 if (!MONGO_URI) throw new Error('Set MONGO_URI in your environment before running this script.');
 await mongoose.connect(MONGO_URI);
 console.log('Connected to MongoDB');
 await insertOne();
 } catch (err) {
 console.error('Error:', err);
 } finally {
 await mongoose.connection.close();
 console.log('Connection closed');
 }
}
main();
