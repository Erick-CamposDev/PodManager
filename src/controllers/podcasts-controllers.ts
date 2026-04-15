import { IncomingMessage, ServerResponse } from "http";
import listEpisodes from "../services/list-episodes";

export default async function getEpisodesList(
  req: IncomingMessage,
  res: ServerResponse,
) {
  const data = await listEpisodes();
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}
