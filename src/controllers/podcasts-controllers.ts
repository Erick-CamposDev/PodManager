import { IncomingMessage, ServerResponse } from "http";
import listEpisodes from "../services/list-episodes";
import filterEpisodes from "../services/filter-episodes";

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
  const data = await filterEpisodes(req.url);
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}
