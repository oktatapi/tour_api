import User from './user.js';
import sequelize from '../database/database.js'
import Guide from './guide.js';
import Tour from './tour.js';

const db = {};

/* Import your models and write here. 
For example User: */
db.User = User;
db.Guide = Guide;
db.Tour = Tour;

// await sequelize.sync({ alter: true })

/*
Write the relationships between the models here.
*/

export default db;
