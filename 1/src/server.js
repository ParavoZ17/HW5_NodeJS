import express from "express";

const startServer = () => {
  const app = express();

  app.get("/", (req, res) => {
    res.set("Content-Type", "text/plain");

    if (req.headers.authorization) {
      res.status(200).send("Authorization header received");
    } else {
      res.status(401).send("Unauthorized");
    }
  });

  const port = Number(process.env.PORT) || 3000;

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
};

export default startServer;
