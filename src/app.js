// Import the Express framework
const express = require('express'); 

// Initialize the Express application instance
const app = express();

// Built-in Middleware: Parses incoming JSON payloads from the frontend
// Without this, req.body would return undefined
app.use(express.json());

// In-memory database (RAM) to store our notes temporarily
// Note: This data will reset every time the server restarts
const notes = [];

/**
 * @route   POST /notes
 * @desc    Create a new note and add it to the array
 */
app.post('/notes', (req, res) => {
    // Push the incoming JSON data from the client into our notes array
    notes.push(req.body);

    // 201 Created: Standard HTTP status code for successful resource creation
    res.status(201).json({ message: 'Note created successfully' });
});

/**
 * @route   GET /notes
 * @desc    Retrieve all notes currently stored in the memory
 */
app.get('/notes', (req, res) => {
    // 200 OK: Standard HTTP status code for a successful request
    res.status(200).json({ message: 'Notes retrieved successfully', notes: notes });
});

/**
 * @route   DELETE /notes/:index
 * @desc    Delete a specific note based on its array index
 */
app.delete('/notes/:index', (req, res) => {
    // Extract the dynamic parameter from the URL
    const index = req.params.index;
    
    // Deletes the item at the specific index 
    // (Pro-tip: 'delete' leaves an 'undefined' hole in the array. In the future, 'notes.splice(index, 1)' is often used to remove the gap!)
    delete notes[index];

    res.status(200).json({ message: "Note deleted successfully" });  
});

/**
 * @route   PATCH /notes/:index
 * @desc    Partially update an existing note's description based on its index
 */
app.patch('/notes/:index', (req, res) => {
    const index = req.params.index;
    const description = req.body.description;

    // Target the specific note and update only the description property
    notes[index].description = description;
    
    res.status(200).json({ message: "Note updated successfully" });
});

// Export the configured app instance so it can be used by server.js
module.exports = app;