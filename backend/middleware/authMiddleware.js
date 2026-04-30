import jwt from 'jsonwebtoken';
import env from '../config/env.js';
import { ERROR_MESSAGES } from '../config/constants.js';

/**
 * Middleware to verify JWT token
 * Attaches user ID to request object if valid
 */
export const verifyToken = (req, res, next) => {
  try {
    // Get token from header
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: ERROR_MESSAGES.UNAUTHORIZED,
        code: 'NO_TOKEN'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, env.JWT_SECRET);
    req.userId = decoded.userId;
    req.userRole = decoded.role;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Token expired. Please login again.',
        code: 'TOKEN_EXPIRED'
      });
    }

    return res.status(401).json({
      success: false,
      message: ERROR_MESSAGES.UNAUTHORIZED,
      code: 'INVALID_TOKEN'
    });
  }
};

/**
 * Middleware to verify admin role
 * Must be used after verifyToken
 */
export const verifyAdmin = (req, res, next) => {
  if (req.userRole !== 'admin') {
    return res.status(403).json({
      success: false,
      message: 'Admin access required',
      code: 'ADMIN_ONLY'
    });
  }
  next();
};

/**
 * Generate JWT token
 */
export const generateToken = (userId, role = 'user') => {
  return jwt.sign(
    { userId, role },
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRATION }
  );
};
