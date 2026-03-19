// @ts-ignore
import { Character } from "../models/Characters";


export const createCharacter = async (data: { name: string; description?: string }) => {
    return Character.create(data);
};

export const getAllCharacters = async () => {
    return Character.findAll();
};

export const getCharacterById = async (id: number) => {
    return Character.findByPk(id);
};

export const getCharacterByName = async (name: string) => {
    return Character.findOne({ where: { name } });
};

export const updateCharacterById = async (id: number, data: Partial<{ name: string; description: string }>) => {
    await Character.update(data, { where: { id } });
    return getCharacterById(id);
};

export const deleteCharacterById = async (id: number) => {
    return Character.destroy({ where: { id } });
};