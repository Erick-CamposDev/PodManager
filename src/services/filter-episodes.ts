import Podcast from "../models/podcastModel";
import getPodcastJson from "../repositories/podcasts-repositories";
import { httpNumber } from "../utils/httpNumbers";

export default async function filterEpisodes(
  podcastName: string | undefined,
): Promise<[Podcast[], number]> {
  const queryString = podcastName?.split("?p=")[1] ?? "";
  const data = await getPodcastJson();

  let responseCode: number = 0;

  const dataFiltered = data.filter((podcast: Podcast) => {
    return podcast.podcast === queryString;
  });

  dataFiltered.length !== 0
    ? (responseCode = httpNumber.OK)
    : (responseCode = httpNumber.NO_CONTENT);

  return [dataFiltered, responseCode];
}
