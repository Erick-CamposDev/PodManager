import * as http from "http";
import {
  getEpisodesList,
  getFilteredEpisodesList,
} from "./controllers/podcasts-controllers";
import { Routes } from "./routes/routes";

const server = http.createServer(
  async (
    req: http.IncomingMessage,
    res: http.ServerResponse<http.IncomingMessage>,
  ) => {
    const [baseUrl, queryString] = req.url?.split("?") ?? ["", ""];

    if (req.method === "GET" && req.url === Routes.LIST) {
      await getEpisodesList(req, res);
      return;
    }
    if (
      req.method === "GET" &&
      req.url === `${Routes.EPISODES}?${queryString}`
    ) {
      await getFilteredEpisodesList(req, res);
      return;
    }
    res.writeHead(404, { "content-type": "plain-text" });
    res.end("ERRO: NÃO FOI ENCONTRADO!");
  },
);

const port = process.env.PORT;

server.listen(port, () => {
  console.log(`SERVIDOR RODANDO NA PORTA ${port}`);
});
