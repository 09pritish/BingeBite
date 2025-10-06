require('dotenv').config();   // still keep this here
const app = require('./src/app');
const connectDB = require('./src/db/db');

connectDB();

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
