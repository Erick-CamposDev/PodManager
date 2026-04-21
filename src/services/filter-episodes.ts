import Podcast from "../models/podcastModel";
import getPodcastJson from "../repositories/podcasts-repositories";

export default async function filterEpisodes(podcastName: string | undefined) {
  const queryString = podcastName?.split("?p=")[1] ?? "";
  const data = await getPodcastJson();

  const dataFiltered = data.filter((podcast: Podcast) => {
    return podcast.podcast === queryString;
  });

  return dataFiltered;
}
