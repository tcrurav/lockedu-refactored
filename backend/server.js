require("dotenv").config();
const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const http = require("http");
const fs = require('fs');
const path = require('path');
const db = require("./models/index.js");

const app = express();

//middleware setup (no need for another library because node already has built-in body parser)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


const corsOptions = {
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
};

app.use(cors(corsOptions));

app.use(express.static(path.join(__dirname, "public")));

const uploadsDir = path.resolve(__dirname, 'public/uploads');

const clearUploadsFolder = () => {
  if (fs.existsSync(uploadsDir)) {
    try {
      const files = fs.readdirSync(uploadsDir);
      for (const file of files) {
        const filePath = path.join(uploadsDir, file);
        fs.unlinkSync(filePath);
      }
    } catch (err) {
      console.error('Error deleting files from uploads:', err);
    }
  }
};

process.on('SIGINT', async () => {
  console.log('\nShutting down server... Cleaning up uploads folder.');
  clearUploadsFolder();
  setTimeout(() => process.exit(), 1000);
});

process.on('SIGTERM', async () => {
  console.log('\nServer is shutting down... Cleaning up uploads folder.');
  clearUploadsFolder();
  setTimeout(() => process.exit(), 1000);
});


app.get("/", (req, res) => {
  res.redirect("/locker");
});

const routes = [
  "locker",
  "box",
  "user",
  "type",
  "item",
  "booking",
  "report",
  "reportLog",
];

routes.forEach((route) => require(`./routes/${route}.routes.js`)(app));

async function runSeeders() {
  const seeders = [
    require("./seeders/01-20241121192833-seed-lockers.js"),
    require("./seeders/02-20241121192910-seed-boxes.js"),
    require("./seeders/06-20241121192926-seed-types.js"),
    require("./seeders/08-20241121192941-seed-items.js"),
    require("./seeders/00-20241121162756-seed-user.js"),
    require("./seeders/03-20241121163651-seed-report.js"),
    require("./seeders/04-20241210162620-seed-bookings.js"),
    require("./seeders/05-20241121192926-seed-notifications.js"),
    require("./seeders/09-20250114162620-seed-reportLog.js"),
    require("./seeders/07-20241121192927-seed-settings.js"),
  ];

  for (const seeder of seeders) {
    await seeder.up(db.sequelize.getQueryInterface(), db.Sequelize);
  }
}


const server = http.createServer(app);


db.sequelize
  .sync({ force: true })
  .then(async () => {
    console.log("Database synced: tables dropped and recreated.");

    runSeeders();

    server.listen(process.env.HOST_PORT_DEV || 8082, '0.0.0.0', () => {
      console.log(`Server running on port ${process.env.HOST_PORT_DEV || 8082}`);
    });

  })
  .catch((error) => {
    console.error("Error syncing database:", error);
  });
