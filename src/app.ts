import express from "express";
import { sequelize } from "./config/database";
import { Character } from "./models/Characters";
import { charactersRouter } from "./routes/characterRouter";
import { gamesRouter } from "./routes/gameRouter";


const app = express();
app.use(express.json());
app.use("/characters", charactersRouter);
app.use("/games", gamesRouter);

(async () => {
    try {
        await sequelize.authenticate();
        console.log("DB connected ✅");

        await Character.sync({ alter: true });
        console.log("Table Characters ready ✅");
        

        app.listen(process.env.PORT || 3336, () => console.log(`Server running 🚀 on port ${process.env.PORT || 3336}`));
    } catch (err) {
        console.error("DB connection error ❌", err);
    }
})();

app.get("/", (req, res) => res.send("Bienvenue sur mon API 🎮"));