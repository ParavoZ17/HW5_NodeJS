import express from "express";

import logger from "./utils/logger.js";

const startServer = () => {
  const app = express();

  app.get("/", async (req, res) => {
    try{
       throw new Error("Вызываем спецтально для тестирования");
      
    }
    catch(error){
     await logger (error);
      res.status(500).set("Content-Type", "text/plain").send("Internal Server Error");
 };
   
  });

  const port = Number(process.env.PORT) || 3000;

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
};

export default startServer;
