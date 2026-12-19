import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export const protect = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({ success: false, message: 'not authorized' })
    }

    const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : authHeader

    try {
        if (!process.env.JWT_SECRET) {
            return res.status(500).json({ success: false, message: 'Server authentication is not configured' })
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const userId = decoded?.id

        if (!userId) {
            return res.status(401).json({ success: false, message: 'not authorized' })
        }

        req.user = await User.findById(userId).select('-password')
        if (!req.user) return res.status(401).json({ success: false, message: 'not authorized' })
        next()
    } catch (error) {
        return res.status(401).json({ success: false, message: 'not authorized' })
    }
}

export const requireOwner = (req, res, next) => {
    if (req.user?.role !== 'owner') {
        return res.status(403).json({ success: false, message: 'Owner access required' })
    }

    next()
}