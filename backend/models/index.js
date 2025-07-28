const dbConfig = require("../config/config.js");
const { Sequelize } = require("sequelize");

const db = {};

let sequelize;

try {
  sequelize = new Sequelize(
    dbConfig.database,
    dbConfig.username,
    dbConfig.password,
    {
      host: dbConfig.host,
      dialect: dbConfig.dialect,
      port: dbConfig.port,
      logging: dbConfig.logging
    }
  );

  sequelize.authenticate();
  console.log("Database connection established successfully.");
} catch (error) {
  console.error("Error: Sequelize failed to initialize:", error.message);
  process.exit(1);
}

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.locker = require("./locker.model.js")(sequelize, Sequelize);
db.box = require("./box.model.js")(sequelize, Sequelize);
db.type = require("./type.model.js")(sequelize, Sequelize);
db.item = require("./item.model.js")(sequelize, Sequelize);
db.user = require("./user.model.js")(sequelize, Sequelize);
db.booking = require("./booking.model.js")(sequelize, Sequelize);
db.report = require("./report.model.js")(sequelize, Sequelize);
db.notification = require("./notification.model.js")(sequelize, Sequelize);
db.reportLog = require("./reportLog.model.js")(sequelize, Sequelize);
db.settings = require("./settings.model.js")(sequelize, Sequelize);

//locker-box Association
db.locker.hasMany(db.box, {
  foreignKey: "lockerId",
  sourceKey: "id",
  onDelete: "CASCADE",
});
db.box.belongsTo(db.locker, {
  foreignKey: "lockerId",
  targetKey: "id",
});

//type-item association
db.type.hasMany(db.item, {
  foreignKey: "typeId",
  sourceKey: "id",
  onDelete: "CASCADE",
});
db.item.belongsTo(db.type, {
  foreignKey: "typeId",
  targetKey: "id",
});

//box-item association
db.box.hasMany(db.item, {
  foreignKey: "boxId",
  sourceKey: "id",
  onDelete: "CASCADE",
});
db.item.belongsTo(db.box, {
  foreignKey: "boxId",
  targetKey: "id",
});

//booking-item association
db.booking.belongsToMany(db.item, {
  through: "bookingItems",
  foreignKey: "bookingId",
  otherKey: "itemId",
  onDelete: "CASCADE",
});
db.item.belongsToMany(db.booking, {
  through: "bookingItems",
  foreignKey: "itemId",
  otherKey: "bookingId",
  onDelete: "CASCADE",
});

//booking-user association
db.user.hasMany(db.booking, {
  foreignKey: "userId",
  sourceKey: "id",
  onDelete: "CASCADE",
});
db.booking.belongsTo(db.user, {
  foreignKey: "userId",
  targetKey: "id",
});

//reports relations
db.report.belongsTo(db.box, {
  foreignKey: "boxId",
  targetKey: "id",
});

db.box.hasMany(db.report, {
  foreignKey: "boxId",
  sourceKey: "id",
  onDelete: "CASCADE",
});

db.report.belongsTo(db.user, {
  foreignKey: "userId",
  targetKey: "id",
});

db.user.hasMany(db.report, {
  foreignKey: "userId",
  targetKey: "id",
  onDelete: "CASCADE",
});

//user-notification association
db.user.hasMany(db.notification, {
  foreignKey: "userId",
  sourceKey: "id",
  onDelete: "CASCADE",
});
db.notification.belongsTo(db.user, {
  foreignKey: 'userId',
  targetKey: 'id',
});

//booking-notification association
db.booking.hasMany(db.notification, {
  foreignKey: 'bookingId',
  targetKey: 'id',
  onDelete: "CASCADE",
});

db.notification.belongsTo(db.booking, {
  foreignKey: 'bookingId',
  targetKey: 'id',
});

//reportsLog relations

db.reportLog.belongsTo(db.report, {
  foreignKey: "reportId",
  targetKey: "id",
});

db.report.hasMany(db.reportLog, {
  foreignKey: "reportId",
  sourceKey: "id",
  onDelete: "CASCADE",
});

//reportLog belongs to user with the role of manager
db.reportLog.belongsTo(db.user, {
  foreignKey: "userId",
  targetKey: "id",
});

db.user.hasMany(db.reportLog, {
  foreignKey: "userId",
  sourceKey: "id",
  onDelete: "CASCADE",
});

//booking-notification association
db.booking.hasMany(db.notification, {
  foreignKey: "bookingId",
  sourceKey: "id",
  onDelete: "CASCADE",
});
db.notification.belongsTo(db.booking, {
  foreignKey: "bookingId",
  targetKey: "id",
});

//user-settings association 
db.user.hasOne(db.settings, {
  foreignKey: 'userId',
  targetKey: 'id',
  onDelete: 'CASCADE',
});
db.settings.belongsTo(db.user, {
  foreignKey: 'userId',
  targetKey: 'id',
});

module.exports = db;
