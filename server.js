const express = require('express');
const app = express();
const DEFAULT_PORT = 3001;

// Serve static files from the "public" directory
app.use(express.static('public'));

let currentLoad = 0;
const MAX_LOAD = 10; // Maximum number of requests the server can handle at once

app.get('/simulate', (req, res) => {
    currentLoad++;

    if (currentLoad > MAX_LOAD) {
        setTimeout(() => {
            currentLoad--;
        }, 1000);
        return res.status(503).json({ message: 'Server overloaded! Please try again later.' });
    }

    setTimeout(() => {
        currentLoad--;
        res.json({ message: 'Request handled successfully!' });
    }, Math.random() * 2000 + 500); // Simulate variable processing time
});

let currentLogins = 0;
const MAX_LOGINS = 10; // Maximum concurrent logins allowed

app.get('/login', (req, res) => {
    currentLogins++;

    if (currentLogins > MAX_LOGINS) {
        setTimeout(() => {
            currentLogins--;
        }, 1000);
        return res.status(503).json({ message: 'System overloaded! Too many login attempts.' });
    }

    setTimeout(() => {
        currentLogins--;
        res.json({ message: 'Login successful!' });
    }, Math.random() * 2000 + 500); // Simulate variable processing time
});

let currentPurchases = 0;
const MAX_PURCHASES = 20; // Maximum concurrent purchases allowed

// Handle GET requests for simulation
app.get('/buy', (req, res) => {
    currentPurchases++;

    if (currentPurchases > MAX_PURCHASES) {
        setTimeout(() => {
            currentPurchases--;
        }, 1000);
        return res.status(503).json({ message: 'Server overloaded! Unable to process your purchase.' });
    }

    const delay = Math.random() * 2000 + 500; // Simulate variable processing time
    setTimeout(() => {
        currentPurchases--;
        if (Math.random() > 0.7) { // 30% chance of failure
            return res.status(500).json({ message: 'Purchase failed! Please try again.' });
        }
        res.json({ message: 'Purchase successful! Your order is confirmed.' });
    }, delay);
});

// Handle POST requests for simulation
app.post('/buy', (req, res) => {
    currentPurchases++;

    if (currentPurchases > MAX_PURCHASES) {
        setTimeout(() => {
            currentPurchases--;
        }, 1000);
        return res.status(503).json({ message: 'Server overloaded! Unable to process your purchase.' });
    }

    const delay = Math.random() * 2000 + 500; // Simulate variable processing time
    setTimeout(() => {
        currentPurchases--;
        if (Math.random() > 0.7) { // 30% chance of failure
            return res.status(500).json({ message: 'Purchase failed! Please try again.' });
        }
        res.json({ message: 'Purchase successful! Your order is confirmed.' });
    }, delay);
});

const PORT = process.env.PORT || DEFAULT_PORT;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});