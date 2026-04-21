import { IncomingMessage, ServerResponse } from "http";
import listEpisodes from "../services/list-episodes";
import filterEpisodes from "../services/filter-episodes";
import { contentType } from "../utils/content-types";

export async function getEpisodesList(
  req: IncomingMessage,
  res: ServerResponse,
) {
  const [data, responseCode] = await listEpisodes();
  res.writeHead(responseCode, { "Content-Type": contentType.JSON });
  res.end(JSON.stringify(data));
}

export async function getFilteredEpisodesList(
  req: IncomingMessage,
  res: ServerResponse,
) {
  const [data, responseCode] = await filterEpisodes(req.url);
  res.writeHead(responseCode, { "Content-Type": contentType.JSON });
  res.end(JSON.stringify(data));
}
