// src/models/Characters.ts
import { DataTypes } from "sequelize";
import { sequelize } from "../config/database";

export const Character = sequelize.define("Character", {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
});