import * as http from "http";
import {
  getEpisodesList,
  getFilteredEpisodesList,
} from "./controllers/podcasts-controllers";

const server = http.createServer(
  async (
    req: http.IncomingMessage,
    res: http.ServerResponse<http.IncomingMessage>,
  ) => {
    const [baseUrl, queryString] = req.url?.split("?") ?? ["", ""];

    if (req.method === "GET" && req.url === "/api/list") {
      await getEpisodesList(req, res);
    }

    if (req.method === "GET" && req.url === "/api/filteredEpisodes")
      await getFilteredEpisodesList(req, res);
  },
);

const port = process.env.PORT || 3821;

server.listen(port, () => {
  console.log(`SERVIDOR RODANDO NA PORTA ${port}`);
});
