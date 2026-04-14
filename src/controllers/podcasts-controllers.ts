import { IncomingMessage, ServerResponse } from "http";

export default async function getEpisodesList(
  req: IncomingMessage,
  res: ServerResponse,
) {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      name: "Erick",
      age: 19,
    }),
  );
}
