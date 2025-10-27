const request = require('supertest');
const app = require('../index');

describe('GET /', () => {
  it('responds with Hello DevOps!', async () => {
    const res = await request(app).get('/');
    expect(res.text).toBe('Hello DevOps!');
    expect(res.statusCode).toBe(200);
  });
});