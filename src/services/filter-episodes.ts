import getPodcastJson from "../repositories/podcasts-repositories";

export default async function filterEpisodes(podcastName: string) {
  const data = await getPodcastJson(podcastName);

  return data;
}
