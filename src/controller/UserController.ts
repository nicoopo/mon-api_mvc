import { Request, Response } from "express";
import { User } from "../models/User";
import bcrypt from "bcrypt";


// Création d'un utilisateur
export const createUser = async (req: Request, res: Response) => {
    try {
        const { username, email, password, role } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ error: "Tous les champs sont obligatoires" });
        }

        const hashedPassword = await bcrypt.hash(password, 10); // hash du mot de passe

        const user = await User.create({
            username,
            email,
            password: hashedPassword,
            role: role || "user",
        });

        // On ne renvoie pas le mot de passe
        const { password: _, ...userWithoutPassword } = user.toJSON();
        res.status(201).json(userWithoutPassword);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Impossible de créer l'utilisateur" });
    }
};

// Récupérer un utilisateur par ID (sans password)
export const getUserById = async (req: Request, res: Response) => {
    const userId = req.params.id as string; // ou `as unknown as number` si c'est un ID numérique
    try {
        const user = await User.findByPk(userId, {
            attributes: ["id", "username", "email", "role", "createdAt", "updatedAt"],
        });

        if (!user) return res.status(404).json({ error: "Utilisateur introuvable" });

        res.json(user);
    } catch (err) {
        res.status(500).json({ error: "Erreur serveur" });
    }
};

// Récupérer tous les utilisateurs (liste limitée)
export const getAllUsers = async (req: Request, res: Response) => {
    try {
        const users = await User.findAll({
            attributes: ["id", "username", "email", "role"],
        });
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: "Erreur serveur" });
    }
};

// Mise à jour sécurisée (username et email uniquement)
export const updateUserById = async (req: Request, res: Response) => {
    const userId = req.params.id as string; // ou `as unknown as number` si c'est un ID numérique
    try {
        const { username, email } = req.body;
        const user = await User.findByPk(userId);

        if (!user) return res.status(404).json({ error: "Utilisateur introuvable" });

        if (username) user.username = username;
        if (email) user.email = email;

        await user.save();

        const { password: _, ...userWithoutPassword } = user.toJSON();
        res.json(userWithoutPassword);
    } catch (err) {
        res.status(500).json({ error: "Erreur serveur" });
    }
};

// Suppression d'un utilisateur
export const deleteUserById = async (req: Request, res: Response) => {
    const userId = req.params.id as string; // ou `as unknown as number` si c'est un ID numérique
    try {
        const user = await User.findByPk(userId);
        if (!user) return res.status(404).json({ error: "Utilisateur introuvable" });

        await user.destroy();
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: "Erreur serveur" });
    }
};