import {findUserByEmail, generateToken, verifyPassword} from "@/lib/auth";
import * as cookie from "cookie";

export default async function handler(req, res) {

    if (req.method !== 'POST') {
        return res.status(405).end();
    }
    const {email, password} = req.body;
    const user = await findUserByEmail(email);

    if (!user || !verifyPassword(password, user.password)) {
        return res.status(401).json({error: 'Invalid email or password'});
    }
    //Generate token
    const token = generateToken(user);

    res.setHeader('Set-Cookie', cookie.serialize('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60,   // 7 days
            path: '/',
        })
    );

    res.status(200).json({
        message: 'Login successful',
        user: {id: user.id, email: user.email, role: user.role}
    })


}