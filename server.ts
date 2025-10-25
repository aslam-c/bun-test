import express, { Request, Response } from "express";

const app = express();
const port = 3000;
const dateStart = Date.now() / 1000;

console.log("dateStart ", dateStart);

app.get("/ping", (req: Request, res: Response) => {
  res.send("Hello is");
});

app.listen(port, () => {
  console.log("Hello bun start");
});

const dateEnd = Date.now() / 1000;
console.log("full ", dateEnd - dateStart);
