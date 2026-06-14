const express = require("express");
const app = express();
const cors = require("cors");
const morgan = require("morgan");
const { PORT } = require("./config/env");
const { globalErrorHandler } = require("./utils/response");
const emailRouter = require("./routes/email-validation.route");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.use("/api/email", emailRouter);

app.use(globalErrorHandler);

app.listen(PORT, () => {
  console.log(`Listening to ${PORT}`);
});
