import Podcast from "../models/podcastModel";
import getPodcastJson from "../repositories/podcasts-repositories";
import { httpNumber } from "../utils/httpNumbers";

export default async function listEpisodes(): Promise<[Podcast[], number]> {
  const data = await getPodcastJson();
  let responseCode: number = 200;

  data.length !== 0
    ? (responseCode = httpNumber.OK)
    : (responseCode = httpNumber.NO_CONTENT);

  return [data, responseCode];
}
