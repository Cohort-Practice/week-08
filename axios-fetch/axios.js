const axios = require('axios');

async function main() {
    const response = await axios.get("/url here");
    console.log(response.data.todos.length);
} main();


// Post Request Example
async function main() {
    const response = await axios.post("/url here");
    console.log(response.data.todos.length);
} main();
