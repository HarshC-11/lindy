const mongoose = require('mongoose');
// Read MongoDB connection string from environment variables or fallback to local default
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/harry';

async function connectToMongo() {
	try {
		await mongoose.connect(mongoURI);
		console.log('MongoDB connected');
	} catch (err) {
		console.error('MongoDB connection error:', err);
		throw err;
	}
}

module.exports = connectToMongo;