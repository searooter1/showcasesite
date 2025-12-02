import bcrypt from 'bcryptjs';
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;
const TOKEN_EXPIRY = '7d';

const users = [
    {
        id: '1',
        email: 'test@durham.ca',
        password: '$2b$10$.sNrAo/vA6UKsRePljZHTeFz8Bl3C3WAfF8xGxnxnS1jhIOx7PD7S',
        role: 'admin'
    },
]

// Check if input pass is the same as the saved/hashed password
export function verifyPassword(input, hashed){
    return bcrypt.compareSync(input, hashed);
}

export function hashPassword(password) {
    return bcrypt.hashSync(password, 10);
}

export function generateToken(user){
    return jwt.sign(
        {userId: user.id, email: user.email, role: user.role},
        JWT_SECRET,
        {expiresIn: TOKEN_EXPIRY}
    );
}

export function verifyToken(token){
    try{
        return jwt.verify(token, JWT_SECRET);
    }catch(err){
        return null;
    }
}

export function findUserByEmail(email){
    return users.find(u => u.email === email);
}



