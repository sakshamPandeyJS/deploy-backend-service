import { prisma } from "../config/db.js";

const getMovies = async (req, res) => {
  const movies = await prisma.movie.findMany({
    orderBy: { createdAt: "desc" },
  });

  res.status(200).json({
    status: "success",
    data: { movies },
  });
};

const getMovieById = async (req, res) => {
  const movie = await prisma.movie.findUnique({
    where: { id: req.params.id },
  });

  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  res.status(200).json({
    status: "success",
    data: { movie },
  });
};

const createMovie = async (req, res) => {
  const movie = await prisma.movie.create({
    data: {
      ...req.body,
      createdBy: req.user.id,
    },
  });

  res.status(201).json({
    status: "success",
    data: { movie },
  });
};

const updateMovie = async (req, res) => {
  const movie = await prisma.movie.findUnique({
    where: { id: req.params.id },
  });

  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  if (movie.createdBy !== req.user.id) {
    return res.status(403).json({ error: "Not allowed to update this movie" });
  }

  const updatedMovie = await prisma.movie.update({
    where: { id: req.params.id },
    data: req.body,
  });

  res.status(200).json({
    status: "success",
    data: { movie: updatedMovie },
  });
};

const deleteMovie = async (req, res) => {
  const movie = await prisma.movie.findUnique({
    where: { id: req.params.id },
  });

  if (!movie) {
    return res.status(404).json({ error: "Movie not found" });
  }

  if (movie.createdBy !== req.user.id) {
    return res.status(403).json({ error: "Not allowed to delete this movie" });
  }

  await prisma.movie.delete({
    where: { id: req.params.id },
  });

  res.status(200).json({
    status: "success",
    message: "Movie deleted successfully",
  });
};

export { getMovies, getMovieById, createMovie, updateMovie, deleteMovie };
