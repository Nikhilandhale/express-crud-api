// Import the configured Express application from the src directory
const app = require('./src/app');

// Define the port the server will listen on
const PORT = 3000;

// Start the server and bind it to the specified port
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});