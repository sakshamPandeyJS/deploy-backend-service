import express from "express";
import {
  getMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
} from "../controllers/movieController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import {
  createMovieSchema,
  updateMovieSchema,
} from "../validators/movieValidators.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", getMovies);
router.get("/:id", getMovieById);
router.post("/", validateRequest(createMovieSchema), createMovie);
router.put("/:id", validateRequest(updateMovieSchema), updateMovie);
router.delete("/:id", deleteMovie);

export default router;
