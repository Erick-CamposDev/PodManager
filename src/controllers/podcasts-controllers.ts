import { IncomingMessage, ServerResponse } from "http";
import listEpisodes from "../services/list-episodes";
import filterEpisodes from "../services/filter-episodes";
import { httpNumber } from "../utils/httpNumbers";
import { contentType } from "../utils/content-types";

export async function getEpisodesList(
  req: IncomingMessage,
  res: ServerResponse,
) {
  const data = await listEpisodes();
  res.writeHead(httpNumber.OK, { "Content-Type": contentType.JSON });
  res.end(JSON.stringify(data));
}

export async function getFilteredEpisodesList(
  req: IncomingMessage,
  res: ServerResponse,
) {
  const data = await filterEpisodes(req.url);
  res.writeHead(httpNumber.OK, { "Content-Type": contentType.JSON });
  res.end(JSON.stringify(data));
}
