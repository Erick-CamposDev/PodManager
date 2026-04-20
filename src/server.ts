import * as http from "http";
import {
  getEpisodesList,
  getFilteredEpisodesList,
} from "./controllers/podcasts-controllers";
import { Routes } from "./routes/routes";
import { httpMethods } from "./utils/http-methods";
import { contentType } from "./utils/content-types";
import { httpNumber } from "./utils/httpNumbers";

const server = http.createServer(
  async (
    req: http.IncomingMessage,
    res: http.ServerResponse<http.IncomingMessage>,
  ) => {
    const [baseUrl, queryString] = req.url?.split("?") ?? ["", ""];

    if (req.method === httpMethods.GET && req.url === Routes.LIST) {
      await getEpisodesList(req, res);
      return;
    }
    if (
      req.method === httpMethods.GET &&
      req.url === `${Routes.EPISODES}?${queryString}`
    ) {
      await getFilteredEpisodesList(req, res);
      return;
    }
    res.writeHead(httpNumber.NOT_FOUND, { "content-type": contentType.TEXT });
    res.end("ERRO: NÃO FOI ENCONTRADO!");
  },
);

const port = process.env.PORT;

server.listen(port, () => {
  console.log(`SERVIDOR RODANDO NA PORTA ${port}`);
});
