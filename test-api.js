
async function runTests() {
    const BASE_URL = 'http://localhost:5000';
    const email = `user_${Date.now()}@example.com`;
    let token = '';

    try {
        console.log('--- TESTING API ---');

        // 1. Check if server is running
        const pingResponse = await fetch(`${BASE_URL}/`);
        const pingText = await pingResponse.text();
        console.log('Server Status:', pingText);

        // 2. Register a new user
        console.log('\nRegistering User:', email);
        const regRes = await fetch(`${BASE_URL}/api/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Test Runner',
                email: email,
                password: 'password123'
            })
        });
        const regData = await regRes.json();
        console.log('Registration Status:', regRes.status);

        // 3. Login
        console.log('\nLogging In...');
        const loginRes = await fetch(`${BASE_URL}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email, password: 'password123' })
        });
        const loginData = await loginRes.json();
        token = loginData.token;
        console.log('Login Status:', loginRes.status);
        console.log('Token Received:', token ? 'YES' : 'NO');

        // 4. Create a note
        if (token) {
            console.log('\nCreating a Note...');
            const noteRes = await fetch(`${BASE_URL}/api/notes`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ title: 'My Automated Note', content: 'Everything is fine' })
            });
            const noteData = await noteRes.json();
            console.log('Create Note Status:', noteRes.status);
            console.log('Created Note ID:', noteData.id);

            // 5. Get My Notes
            console.log('\nFetching My Notes...');
            const myNotesRes = await fetch(`${BASE_URL}/api/notes`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const myNotesData = await myNotesRes.json();
            console.log('Notes Found:', myNotesData.length);
        }

        console.log('\n--- TESTS COMPLETED SUCCESSFULLY ---');

    } catch (err) {
        console.error('\n--- TEST FAILED ---');
        console.error(err.message);
    }
}

runTests();
