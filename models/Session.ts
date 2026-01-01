import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database.js';
import { SessionAttributes } from '../types/index.js';

class Session extends Model<SessionAttributes> {}

Session.init(
  {
    sid: {
      type: DataTypes.STRING(36),
      primaryKey: true,
    },
    expires: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    data: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'sessions',
    timestamps: true,
    underscored: true,
  }
);

export default Session;