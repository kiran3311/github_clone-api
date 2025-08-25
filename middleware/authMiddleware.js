const secretKey = "codemanager@2025"
const jwt = require('jsonwebtoken');
const UserModel = require("../models/userModel");

// const authMiddleware = (allowedRol = []) => {
//     return (req, res, next) => {
//         const token = req.headers['authorization'];
//         if (!token) {
//             return res.status(401).json({ message: 'Unauthorized' });
//         }

//         jwt.verify(token, secretKey, async (err, decoded) => {
//             if (err) {
//                 return res.status(403).json({ message: 'Forbidden' });
//             }
//             req.user = decoded;
//             const user = await UserModel.findOne({ where: { ID: decoded.id } })
//             if (!user || user.SESSION_TOKEN !== token) {
//                 return res.status(403).json({ message: "Invalid session or token." });
//             }
//             // Check if the user's role is allowed
//             if (allowedRol.length && !allowedRol.includes(decoded.role)) {
//                 return res.status(403).json({ message: 'Forbidden: You do not have access to this resource' });
//             }
//             next();
//         });
//     };
// }





const authMiddleware = (roles = []) => {
  return async (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) return res.status(401).json({ message: "Missing token" });

    try {
      const decoded = jwt.verify(token, secretKey);

      const user = await UserModel.findByPk(decoded.id);

      if (!user || user.SESSION_TOKEN !== token) {
        return res.status(403).json({ message: "Invalid session" });
      }

      req.user = decoded;
      if (roles.length && !roles.includes(decoded.role)) {
        return res.status(403).json({ message: "Unauthorized role" });
      }

      next();

    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        const user = await UserModel.findOne({ where: { SESSION_TOKEN: token } });
        if (user) {
          user.SESSION_TOKEN = null;
          await user.save();
        }
        return res.status(401).json({ message: "Session expired" });
      }

      return res.status(401).json({ message: "Token invalid" });
    }
  };
};





module.exports = authMiddleware;