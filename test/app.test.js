const request = require('supertest');
const express = require('express');

// Setup a lightweight version of your app
const app = express();
app.get('/', (req, res) => res.send('Hello DevOps!'));

describe('GET /', () => {
  it('responds with Hello DevOps!', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe('Hello DevOps!');
  });
});