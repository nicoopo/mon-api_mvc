import { Router } from "express";
import * as controller from "../controller/characterController";

export const charactersRouter = Router();

charactersRouter.post("/", controller.createOneCharacter);
charactersRouter.get("/", controller.getAllCharacter);
charactersRouter.get("/id/:id", controller.getOneCharacterById);
charactersRouter.get("/name/:name", controller.getOneCharacterByName);
charactersRouter.patch("/id/:id", controller.updateOneCharacterById);
charactersRouter.delete("/id/:id", controller.deleteOneCharacterById);