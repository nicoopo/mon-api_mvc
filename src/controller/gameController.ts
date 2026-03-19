import { Request, Response } from "express";
import * as repo from "../repositories/gameRepository";

export const createOneGame = async (req: Request, res: Response) => {
    try {
        const game = await repo.createGame(req.body);
        res.status(201).json(game);
    } catch (err) {
        res.status(500).json({ error: err });
    }
};

export const getAllGames = async (_req: Request, res: Response) => {
    try {
        const games = await repo.getAllGames();
        res.json(games);
    } catch (err) {
        res.status(500).json({ error: err });
    }
};

export const getOneGameById = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const game = await repo.getGameById(id);

        if (!game) return res.status(404).json({ error: "Game not found" });

        res.json(game);
    } catch (err) {
        res.status(500).json({ error: err });
    }
};

export const updateOneGameById = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const updated = await repo.updateGameById(id, req.body);

        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: err });
    }
};

export const deleteOneGameById = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        await repo.deleteGameById(id);

        res.json({ message: "Game deleted" });
    } catch (err) {
        res.status(500).json({ error: err });
    }
};