const request = require('supertest');
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

// import the actual server app
const app = require('../server');

// connect to test database
beforeAll(async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/darshan';
  await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe('Basic API tests', () => {
  it('should return health OK', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toEqual(200);
    expect(res.body.status).toBe('ok');
  });

  let token;
  const testEmail = `testuser${Date.now()}@example.com`;
  const testPassword = 'password123';

  it('should register a new user', async () => {
    const res = await request(app)
      .post('/api/users/register')
      .send({ name: 'Test User', email: testEmail, password: testPassword });
    expect([201, 400]).toContain(res.statusCode);
    if (res.statusCode === 201) {
      expect(res.body.token).toBeDefined();
    }
  });

  it('should login with existing user', async () => {
    const res = await request(app)
      .post('/api/users/login')
      .send({ email: testEmail, password: testPassword });
    expect([200, 400]).toContain(res.statusCode);
    if (res.statusCode === 200) {
      expect(res.body.token).toBeDefined();
      token = res.body.token;
    }
  });

  it('should fetch temples list', async () => {
    const res = await request(app).get('/api/temples');
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('should access profile with token', async () => {
    if (token) {
      const res = await request(app)
        .get('/api/users/profile')
        .set('Authorization', `Bearer ${token}`);
      expect(res.statusCode).toEqual(200);
      expect(res.body.email).toBe(testEmail);
    } else {
      expect(token).toBeTruthy();
    }
  });
});
