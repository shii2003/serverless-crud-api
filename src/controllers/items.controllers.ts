import { Request, Response, NextFunction } from "express";
import * as svc from "../services/items.services";

export const getAllItems = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const items = await svc.getAll();
        res.json(items);
    } catch (err) {
        next(err);
    }
};

export const getItemById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = req.params.id;
        const item = await svc.getById(id);
        if (!item) return res.status(404).json({ message: "Not found" });
        res.json(item);
    } catch (err) {
        next(err);
    }
};

export const createItem = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const payload = req.body;
        const newItem = await svc.create(payload);
        res.status(201).json(newItem);
    } catch (err) {
        next(err);
    }
};

export const updateItem = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = req.params.id;
        const payload = req.body;
        const updated = await svc.update(id, payload);
        if (!updated) return res.status(404).json({ message: "Not found" });
        res.json(updated);
    } catch (err) {
        next(err);
    }
};

export const deleteItem = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = req.params.id;
        const deleted = await svc.remove(id);
        if (!deleted) return res.status(404).json({ message: "Not found" });
        res.json({ message: "Deleted" });
    } catch (err) {
        next(err);
    }
};
