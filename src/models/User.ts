import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database";

// Définition du type pour le rôle
export type UserRole = "user" | "admin";

export class User extends Model {
    public id!: number;
    public username!: string;
    public email!: string;
    public password!: string;
    public role!: UserRole; // rôle limité à "user" ou "admin"
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

User.init(
    {
        id: {
            type: DataTypes.INTEGER.UNSIGNED,
            autoIncrement: true,
            primaryKey: true,
        },
        username: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: { isEmail: true },
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        role: {
            type: DataTypes.ENUM("user", "admin"), // restriction à "user" ou "admin"
            allowNull: false,
            defaultValue: "user",
        },
    },
    {
        sequelize,
        tableName: "users",
    }
);