import User from '../models/user.model.js';
import jwt from 'jsonwebtoken';
import { expressjwt } from 'express-jwt';
import config from '../../config/config.js';

const publicUser = (user) => ({ _id: user._id, name: user.name, email: user.email, role: user.role });

const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: 'Name, email, and password are required.' });
    const exists = await User.findOne({ email: email.toLowerCase().trim() });
    if (exists) return res.status(409).json({ error: 'An account with this email already exists.' });
    const user = new User({ name: name.trim(), email: email.toLowerCase().trim(), password, role: 'user' });
    await user.save();
    return res.status(201).json({ message: 'Account created. You can now sign in.', user: publicUser(user) });
  } catch (err) { return res.status(400).json({ error: err.message }); }
};

const signin = async (req, res) => {
  try {
    const email = String(req.body.email || '').toLowerCase().trim();
    const user = await User.findOne({ email });
    if (!user || !user.authenticate(req.body.password)) return res.status(401).json({ error: 'Invalid email or password.' });
    const token = jwt.sign({ _id: user._id.toString(), role: user.role }, config.jwtSecret, { expiresIn: '1d' });
    return res.json({ token, user: publicUser(user) });
  } catch (err) { return res.status(500).json({ error: 'Could not sign in.' }); }
};

const signout = (_req, res) => res.status(200).json({ message: 'Signed out successfully.' });
const requireSignin = expressjwt({ secret: config.jwtSecret, algorithms: ['HS256'], requestProperty: 'auth' });
const hasAuthorization = (req, res, next) => {
  if (req.profile && req.auth && req.profile._id.toString() === req.auth._id) return next();
  return res.status(403).json({ error: 'You are not authorized to perform this action.' });
};
const requireAdmin = (req, res, next) => req.auth?.role === 'admin' ? next() : res.status(403).json({ error: 'Admin access required.' });
export default { signup, signin, signout, requireSignin, hasAuthorization, requireAdmin };
