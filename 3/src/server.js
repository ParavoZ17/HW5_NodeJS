import express from "express";

const startServer = () => {
  const app = express();

  app.all("/", (req, res) => {
    res.set("Content-Type", "text/plain");
    if (req.method === "PUT"){
      res.status(200).json({message: "PUT-запрос обработан"})
    } 
    else if (req.method === "DELETE"){
      res.status(200).json({message: "DELETE-запрос обработан"})
    }
    else {
      res.status (400).json({message: `${req.method} метода нет в задании`})
    }

  });

  const port = Number(process.env.PORT) || 3000;

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
};

export default startServer;
