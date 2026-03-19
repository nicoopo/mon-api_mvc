import { Game } from "../models/Game";

export const createGame = async (data: {
    title: string;
    releaseYear: number;
    platform: string;
    description?: string;
}) => {
    return await Game.create(data);
};

export const getAllGames = async () => {
    return await Game.findAll();
};

export const getGameById = async (id: number) => {
    return await Game.findByPk(id);
};

export const updateGameById = async (
    id: number,
    data: Partial<{
        title: string;
        releaseYear: number;
        platform: string;
        description: string;
    }>
) => {
    await Game.update(data, { where: { id } });
    return await Game.findByPk(id);
};

export const deleteGameById = async (id: number) => {
    return await Game.destroy({ where: { id } });
};