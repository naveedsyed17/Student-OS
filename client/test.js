const axios = require('axios');
async function test() {
  try {
    const res = await axios.post('http://localhost:5000/api/auth/register', { name: 'Test User', email: 'test12345@test.com', password: 'password123' });
    const token = res.data.token;
    console.log('Registered', res.data);
    
    const putRes = await axios.put('http://localhost:5000/api/auth/profile', {
      age: 20,
      college: 'MIT',
      currentYear: '2nd Year',
      passoutYear: 2026,
      extraDetails: 'Testing'
    }, { headers: { Authorization: `Bearer ${token}` } });
    console.log('Updated profile', putRes.data);
  } catch(e) {
    console.error('Error:', e.response ? e.response.data : e.message);
  }
}
test();
