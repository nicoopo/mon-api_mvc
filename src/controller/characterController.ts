import { Request, Response } from "express";
import * as repo from "../repositories/characterRepository";

export const createOneCharacter = async (req: Request, res: Response) => {
    try {
        const character = await repo.createCharacter(req.body);
        res.status(201).json(character);
    } catch (error) {
        res.status(500).json({ error });
    }
};

export const getAllCharacter = async (_req: Request, res: Response) => {
    try {
        const characters = await repo.getAllCharacters();
        res.json(characters);
    } catch (error) {
        res.status(500).json({ error });
    }
};

export const getOneCharacterById = async (req: Request, res: Response) => {
    try {
        const character = await repo.getCharacterById(Number(req.params.id));
        if (!character) return res.status(404).json({ message: "Not found" });
        res.json(character);
    } catch (error) {
        res.status(500).json({ error });
    }
};

export const getOneCharacterByName = async (req: Request, res: Response) => {
    try {
        const character = await repo.getCharacterByName(req.params.name as string);
        if (!character) return res.status(404).json({ message: "Not found" });
        res.json(character);
    } catch (error) {
        res.status(500).json({ error });
    }
};

export const updateOneCharacterById = async (req: Request, res: Response) => {
    try {
        const character = await repo.updateCharacterById(Number(req.params.id), req.body);
        if (!character) return res.status(404).json({ message: "Not found" });
        res.json(character);
    } catch (error) {
        res.status(500).json({ error });
    }
};

export const deleteOneCharacterById = async (req: Request, res: Response) => {
    try {
        const deleted = await repo.deleteCharacterById(Number(req.params.id));
        if (!deleted) return res.status(404).json({ message: "Not found" });
        res.json({ message: "Deleted successfully" });
    } catch (error) {
        res.status(500).json({ error });
    }
};