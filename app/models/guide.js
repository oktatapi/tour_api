import { DataTypes } from 'sequelize'
import sequelize from '../database/database.js'

const Guide = sequelize.define('guides', {
    name: { type: DataTypes.STRING,  allowNull: false  },
    language: { type: DataTypes.STRING,  allowNull: true  },
    experience: { type: DataTypes.INTEGER,  allowNull: true  },
    speciality: { type: DataTypes.STRING,  allowNull: true  }
}, {
    timestamps: true,
    freezeTableName: true
})

export default Guide
