const cron = require('node-cron');
const jwt = require('jsonwebtoken');
const  UserModel  = require('../models/userModel'); // Adjust import as per setup
const { Op } = require('sequelize');
const secretKey =  'codemanager@2025';

cron.schedule('* * * * *', async () => {
  console.log('Running session cleanup...');

  const users = await UserModel.findAll({
    where: {
      SESSION_TOKEN: { [Op.ne]: null }
    }
  });

  for (const user of users) {
    try {
      jwt.verify(user.SESSION_TOKEN, secretKey);
    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        console.log(` Clearing expired session for ${user.USERNAME}`);
        user.SESSION_TOKEN = null;
        await user.save();
      }
    }
  }
});
