// import { createServer } from "node:http";

// const server = createServer((request, response) => {
//   response.write("Nayara pretona!");
//   return response.end();
// });

// server.listen(3333);

//micro framework: só traz o básico, não é engessado (como o Nest)

import { fastify } from "fastify";
import DataBasePostgres from "./databasePostgres.js";

const server = fastify();

// const database = new DataBaseMemory();
const database = new DataBasePostgres();

server.get("/videos", (req) => {
  const search = req.query.search;

  const videos = database.list(search);

  return videos;
});

//Request body

// POST - Criar vídeo
server.post("/videos", async (req, reply) => {
  const { title, description, duration } = req.body ?? {};

  if (!title || !description || duration === undefined) {
    return reply.status(400).send({
      message: "Os campos title, description e duration são obrigatórios.",
    });
  }

  await database.create({
    title,
    description,
    duration,
  });

  return reply.status(201).send();
});

// PUT - Atualizar vídeo
server.put("/videos/:id", async (req, reply) => {
  const { id } = req.params;
  const { title, description, duration } = req.body ?? {};

  if (!title || !description || duration === undefined) {
    return reply.status(400).send({
      message: "Os campos title, description e duration são obrigatórios.",
    });
  }

  await database.update(id, {
    title,
    description,
    duration,
  });

  return reply.status(204).send();
});

// DELETE - Remover vídeo
server.delete("/videos/:id", async (req, reply) => {
  const { id } = req.params;

  await database.delete(id);

  return reply.status(204).send();
});

// Inicialização do servidor
const start = async () => {
  try {
    await server.listen({ host: "0.0.0.0", port: process.env.PORT ?? 3333 });
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();
