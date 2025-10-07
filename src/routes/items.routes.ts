import { Router } from "express";
import * as controller from "../controllers/items.controllers";

const router = Router();

router.get("/", controller.getAllItems);
router.get("/:id", controller.getItemById);
router.post("/", controller.createItem);
router.put("/:id", controller.updateItem);
router.delete("/:id", controller.deleteItem);

export default router;
