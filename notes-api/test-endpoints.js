
const http = require('http');

function post(path, data) {
    return new Promise((resolve, reject) => {
        const body = JSON.stringify(data);
        const req = http.request({
            hostname: 'localhost',
            port: 5000,
            path: path,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(body)
            }
        }, (res) => {
            let resBody = '';
            res.on('data', chunk => resBody += chunk);
            res.on('end', () => {
                try {
                    resolve({ statusCode: res.statusCode, body: JSON.parse(resBody) });
                } catch (e) {
                    resolve({ statusCode: res.statusCode, body: resBody });
                }
            });
        });
        req.on('error', reject);
        req.write(body);
        req.end();
    });
}

async function runTests() {
    try {
        console.log('Testing Registration...');
        const regRes = await post('/api/auth/register', {
            name: 'Daksh',
            email: 'daksh@example.com',
            password: 'password123'
        });
        console.log('Registration Status:', regRes.statusCode);
        console.log('Registration Body:', regRes.body);

        console.log('\nTesting Login...');
        const loginRes = await post('/api/auth/login', {
            email: 'daksh@example.com',
            password: 'password123'
        });
        console.log('Login Status:', loginRes.statusCode);
        console.log('Login Body:', loginRes.body);

        if (loginRes.body && loginRes.body.token) {
            console.log('\nSUCCESS: Got Token!');
        } else {
            console.log('\nFAILURE: No Token.');
        }

    } catch (e) {
        console.error('Test Failed:', e);
    }
}

runTests();
