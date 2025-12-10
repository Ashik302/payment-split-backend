const app = require('./src/server')

app.listen(1010, '0.0.0.0', () => {
    console.log('Server running on port 1010');
});
