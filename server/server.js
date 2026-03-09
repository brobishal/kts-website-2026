const app = require("./app");
const sequelize = require("./src/config/database");
const port = process.env.port || 5000;

(async () => {
  try {
    await sequelize.authenticate();
    app.listen(port, () => {});
  } catch (error) {}
})();

app.use("/", (req, res) => {
  return res.send("Hello from server");
});
