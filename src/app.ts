import http from "http";
import {
  getEpisodesList,
  getFilteredEpisodesList,
} from "./controllers/podcasts-controllers";
import { httpMethods } from "./utils/http-methods";
import { Routes } from "./routes/routes";
import { contentType } from "./utils/content-types";
import { httpNumber } from "./utils/httpNumbers";

export const app = async (
  req: http.IncomingMessage,
  res: http.ServerResponse<http.IncomingMessage>,
) => {
  const queryString = req.url?.split("?")[1];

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
};
