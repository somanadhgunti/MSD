
const os = require('os');
const express = require('express');
const cors = require('cors');

const productRoutes = require('./routes/products');

const app = express();
const PORT = 4000;

app.use((req, res, next) => {
    console.log(`[HTTP Log] ${req.method} ${req.url}`);
    next();
});


app.use(cors());


app.use(express.json());

app.get('/', (req, res) => {
    res.send('API is running! Access /products to view data.');
});


app.use('/products', productRoutes);


app.listen(PORT, () => {
    console.log(`\n🎉 Server is running on http://localhost:${PORT}`);
    
    console.log('--- System Information ---');
    console.log(`Platform: ${os.platform()}`);
    console.log(`CPU Cores: ${os.cpus().length}`);
    console.log(`System Uptime: ${(os.uptime() / 3600).toFixed(2)} hours`);
    console.log('--------------------------\n');
});