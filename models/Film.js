const { DataTypes } = require('sequelize');
const sequelize = require('../config/db.js');

const Film = sequelize.define('Film', {
  film_id: {
    type: DataTypes.SMALLINT.UNSIGNED,
    autoIncrement: true,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  release_year: {
    type: DataTypes.SMALLINT, // Sequelize doesn't have YEAR type; use SMALLINT or INTEGER
    allowNull: true,
    validate: {
      isInt: true,
      min: 1901,
      max: 2155 // MySQL YEAR(4) supports 1901–2155
    }
  },
  language_id: {
    type: DataTypes.TINYINT.UNSIGNED,
    allowNull: false
  },
  original_language_id: {
    type: DataTypes.TINYINT.UNSIGNED,
    allowNull: true
  },
  rental_duration: {
    type: DataTypes.TINYINT.UNSIGNED,
    allowNull: false,
    defaultValue: 3
  },
  rental_rate: {
    type: DataTypes.DECIMAL(6, 2),
    allowNull: false,
    defaultValue: 4.99
  },
  length: {
    type: DataTypes.SMALLINT.UNSIGNED,
    allowNull: true
  },
  replacement_cost: {
    type: DataTypes.DECIMAL(7, 2),
    allowNull: false,
    defaultValue: 19.99
  },
  rating: {
    type: DataTypes.ENUM('G', 'PG', 'PG-13', 'R', 'NC-17'),
    allowNull: true,
    defaultValue: 'G'
  },
  special_features: {
    type: DataTypes.STRING,
    allowNull: true,
    get() {
        const value = this.getDataValue('special_features');
        return value ? value.split(',') : [];
    },
    set(value) {
        this.setDataValue('special_features', Array.isArray(value) ? value.join(',') : value);
    }
  },  
  last_update: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'film',
  timestamps: false,
});

module.exports = Film;
