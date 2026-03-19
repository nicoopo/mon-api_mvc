import { Router } from "express";
import * as controller from "../controller/gameController";

export const gamesRouter = Router();

gamesRouter.post("/", controller.createOneGame);
gamesRouter.get("/", controller.getAllGames);
gamesRouter.get("/:id", controller.getOneGameById);
gamesRouter.patch("/:id", controller.updateOneGameById);
gamesRouter.delete("/:id", controller.deleteOneGameById);