import * as http from "http";
import getEpisodesList from "./controllers/podcasts-controllers";

const server = http.createServer(
  async (
    req: http.IncomingMessage,
    res: http.ServerResponse<http.IncomingMessage>,
  ) => {
    if (req.method === "GET") {
      await getEpisodesList(req, res);
    }
  },
);

const port = process.env.PORT || 3821;

server.listen(port, () => {
  console.log(`SERVIDOR RODANDO NA PORTA ${port}`);
});
