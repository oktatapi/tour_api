import { DataTypes } from 'sequelize'
import sequelize from '../database/database.js'

const Tour = sequelize.define('tours', {
    title: { type: DataTypes.STRING,  allowNull: false  },
    location: { type: DataTypes.STRING,  allowNull: false  },
    difficulty: { type: DataTypes.STRING,  allowNull: true  },
    price: { type: DataTypes.INTEGER,  allowNull: true  }
}, {
    timestamps: true,
    freezeTableName: true
})

export default Tour
