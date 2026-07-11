const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/knights", require("./routes/knights"));
app.use("/api/fortunes", require("./routes/fortunes"));
app.use("/api/mobs", require("./routes/mobs"));
app.use("/api/game", require("./routes/gameData"));
app.use("/api/battles", require("./routes/battles"));


app.listen(3001, () => {
    console.log("server running on http://localhost:3001");
});
