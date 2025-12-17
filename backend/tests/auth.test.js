const request = require('supertest');
const app = require('../server');
const mongoose = require('mongoose');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

// Mock Mongoose models and bcrypt
jest.mock('../models/User');
jest.mock('bcryptjs');

// Mock mongoose connection to avoid actual DB connection during tests
jest.spyOn(mongoose, 'connect').mockImplementation(() => Promise.resolve());

describe('Auth Endpoints', () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('POST /api/auth/signup', () => {
        it('should create a new user', async () => {
            User.findOne.mockResolvedValue(null); // User does not exist
            bcrypt.genSalt.mockResolvedValue('salt');
            bcrypt.hash.mockResolvedValue('hashedPassword');

            // Mock the save method on the instance
            // Since `new User(...)` returns an object, we need to mock the implementation of the constructor or prototype
            // But User is a mock, so we can mock the implementation.
            User.mockImplementation(() => ({
                save: jest.fn().mockResolvedValue(true),
                id: 'mockUserId',
                name: 'Test User',
                email: 'test@example.com'
            }));

            const res = await request(app)
                .post('/api/auth/signup')
                .send({
                    name: 'Test User',
                    email: 'test@example.com',
                    password: 'password123'
                });

            expect(res.statusCode).toEqual(200);
            expect(res.body).toHaveProperty('token');
        });

        it('should return 400 if user already exists', async () => {
            User.findOne.mockResolvedValue({ email: 'test@example.com' }); // User exists

            const res = await request(app)
                .post('/api/auth/signup')
                .send({
                    name: 'Test User',
                    email: 'test@example.com',
                    password: 'password123'
                });

            expect(res.statusCode).toEqual(400);
            expect(res.body).toHaveProperty('message', 'User already exists');
        });
    });

    describe('POST /api/auth/signin', () => {
        it('should login existing user with correct password', async () => {
            const mockUser = {
                id: 'mockUserId',
                name: 'Test User',
                email: 'test@example.com',
                password: 'hashedPassword'
            };
            User.findOne.mockResolvedValue(mockUser);
            bcrypt.compare.mockResolvedValue(true); // Password matches

            const res = await request(app)
                .post('/api/auth/signin')
                .send({
                    email: 'test@example.com',
                    password: 'password123'
                });

            expect(res.statusCode).toEqual(200);
            expect(res.body).toHaveProperty('token');
        });

        it('should return 400 with invalid credentials (user not found)', async () => {
            User.findOne.mockResolvedValue(null);

            const res = await request(app)
                .post('/api/auth/signin')
                .send({
                    email: 'wrong@example.com',
                    password: 'password123'
                });

            expect(res.statusCode).toEqual(400);
            expect(res.body).toHaveProperty('message', 'Invalid Credentials');
        });

        it('should return 400 with invalid credentials (wrong password)', async () => {
            const mockUser = {
                id: 'mockUserId',
                password: 'hashedPassword'
            };
            User.findOne.mockResolvedValue(mockUser);
            bcrypt.compare.mockResolvedValue(false); // Password does not match

            const res = await request(app)
                .post('/api/auth/signin')
                .send({
                    email: 'test@example.com',
                    password: 'wrongpassword'
                });

            expect(res.statusCode).toEqual(400);
            expect(res.body).toHaveProperty('message', 'Invalid Credentials');
        });
    });
});
