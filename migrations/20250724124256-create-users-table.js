'use strict';

/** @type {import('sequelize-cli').Migration} */


module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('USERS', {
      ID: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
        unique: true
      },
      FULLNAME: {
        type: Sequelize.STRING,
        allowNull: true
      },
      USERNAME: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },
      EMPCODE: {
        type: Sequelize.STRING,
        allowNull: true
      },
      PASSWORD: {
        type: Sequelize.STRING,
        allowNull: true
      },
      ROLE: {
        type: Sequelize.STRING,
        allowNull: true,
        defaultValue: 'user'
      },
      ALLOWACCESS: {
        type: Sequelize.BOOLEAN,
        allowNull: true,
        defaultValue: false
      },
      CREATEDAT: {
        type: Sequelize.DATE,
        allowNull: true
      },
      UPDATEDAT: {
        type: Sequelize.DATE,
        allowNull: true
      },
      ISDELETEUSER: {
        type: Sequelize.BOOLEAN,
        allowNull: true,
        defaultValue: false
      },
      SESSION_TOKEN: {
          type: DataTypes.STRING,
          allowNull: true,
      }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('USERS');
  }
};
