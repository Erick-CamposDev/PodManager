import { IncomingMessage } from "http";
import getPodcastJson from "../repositories/podcasts-repositories";

export default async function filterEpisodes(podcastName: string | undefined) {
  const queryString = podcastName?.split("?p=")[1] ?? "";
  const data = await getPodcastJson(queryString);

  return data;
}
