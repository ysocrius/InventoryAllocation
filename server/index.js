const express = require('express');
const cors = require('cors');
const { initDb } = require('./database/db');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use('/order', orderRoutes);

initDb().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
}).catch(err => {
    console.error(err);
});
