import { IncomingMessage, ServerResponse } from "http";
import listEpisodes from "../services/list-episodes";
import filterEpisodes from "../services/filter-episodes";
import { json } from "stream/consumers";

export async function getEpisodesList(
  req: IncomingMessage,
  res: ServerResponse,
) {
  const data = await listEpisodes();
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

export async function getFilteredEpisodesList(
  req: IncomingMessage,
  res: ServerResponse,
) {
  const queryString = req.url?.split("?p=")[1] ?? "";
  const data = await filterEpisodes(queryString);
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}
