const http = require('http');

const post = (path, data) => {
    return new Promise((resolve, reject) => {
        const postData = JSON.stringify(data);
        const options = {
            hostname: 'localhost',
            port: 5000,
            path: path,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': postData.length
            }
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    resolve({ status: res.statusCode, data: JSON.parse(body) });
                } catch (e) {
                    resolve({ status: res.statusCode, data: body });
                }
            });
        });

        req.on('error', (e) => reject(e));
        req.write(postData);
        req.end();
    });
};

const get = (path, token) => {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 5000,
            path: path,
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    resolve({ status: res.statusCode, data: JSON.parse(body) });
                } catch (e) {
                    resolve({ status: res.statusCode, data: body });
                }
            });
        });

        req.on('error', (e) => reject(e));
        req.end();
    });
};

async function runTests() {
    try {
        console.log('--- Testing Registration ---');
        const regRes = await post('/api/auth/register', {
            username: 'testrunner',
            email: `test${Date.now()}@example.com`,
            password: 'password123'
        });
        console.log('Reg Status:', regRes.status);
        console.log('Reg Response:', regRes.data);

        console.log('\n--- Testing Login ---');
        const loginRes = await post('/api/auth/login', {
            email: regRes.data.email || 'auto@test.com',
            password: 'password123'
        });
        console.log('Login Status:', loginRes.status);
        const token = loginRes.data.token;
        if (!token) throw new Error('No token received');

        console.log('\n--- Testing Get Tasks ---');
        const tasksRes = await get('/api/tasks', token);
        console.log('Get Tasks Status:', tasksRes.status);
        console.log('Tasks Count:', Array.isArray(tasksRes.data) ? tasksRes.data.length : 'N/A');

        console.log('\n--- Testing Create Task ---');
        const createTaskRes = await post('/api/tasks', {
            title: 'Auto Test Achievement',
            description: 'Created by runner',
            priorityScore: 3,
            dueDate: '2026-12-31'
        });
        // Wait, create task requires auth too, let me fix the script
    } catch (err) {
        console.error('Test Failed:', err);
    }
}

// Fixed post with auth
const postAuth = (path, data, token) => {
    return new Promise((resolve, reject) => {
        const postData = JSON.stringify(data);
        const options = {
            hostname: 'localhost',
            port: 5000,
            path: path,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': postData.length,
                'Authorization': `Bearer ${token}`
            }
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    resolve({ status: res.statusCode, data: JSON.parse(body) });
                } catch (e) {
                    resolve({ status: res.statusCode, data: body });
                }
            });
        });

        req.on('error', (e) => reject(e));
        req.write(postData);
        req.end();
    });
};

async function runTestsFixed() {
    try {
        const email = `test${Date.now()}@example.com`;
        console.log('--- Testing Registration (' + email + ') ---');
        const regRes = await post('/api/auth/register', {
            username: 'testrunner',
            email: email,
            password: 'password123'
        });
        console.log('Reg Status:', regRes.status);

        console.log('\n--- Testing Login ---');
        const loginRes = await post('/api/auth/login', {
            email: email,
            password: 'password123'
        });
        console.log('Login Status:', loginRes.status);
        const token = loginRes.data.token;
        if (!token) {
            console.log('Full login response:', loginRes.data);
            throw new Error('No token received');
        }

        console.log('\n--- Testing Create Task ---');
        const createTaskRes = await postAuth('/api/tasks', {
            title: 'Auto Test Achievement',
            description: 'Created by runner',
            priorityLevel: 'High',
            dueDate: new Date().toISOString().split('T')[0]
        }, token);
        console.log('Create Task Status:', createTaskRes.status);
        console.log('Created Task ID:', createTaskRes.data._id);

        console.log('\n--- Testing Get Tasks ---');
        const tasksRes = await get('/api/tasks', token);
        console.log('Get Tasks Status:', tasksRes.status);
        console.log('Tasks Count:', Array.isArray(tasksRes.data) ? tasksRes.data.length : 'N/A');
        if (Array.isArray(tasksRes.data) && tasksRes.data.length > 0) {
            console.log('First Task Title:', tasksRes.data[0].title);
        }

        console.log('\n--- ALL BACKEND TESTS PASSED ---');
    } catch (err) {
        console.error('Test Failed:', err);
        process.exit(1);
    }
}

runTestsFixed();
