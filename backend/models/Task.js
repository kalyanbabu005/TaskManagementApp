const { DataTypes, Model } = require('sequelize');

class Task extends Model {}

module.exports = {
  Task,
  initTask: (sequelize) => {
    Task.init(
      {
        id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          autoIncrement: true
        },
        title: {
          type: DataTypes.STRING,
          allowNull: false
        },
        description: {
          type: DataTypes.TEXT
        },
        status: {
          type: DataTypes.STRING,
          defaultValue: 'Pending'
        },
        createdAt: {
          type: DataTypes.DATE,
          defaultValue: DataTypes.NOW
        }
      },
      {
        sequelize,
        modelName: 'Task',
        timestamps: false
      }
    );
    return Task;
  }
};