import getPodcastJson from "../repositories/podcasts-repositories";

export default async function listEpisodes() {
  const data = await getPodcastJson();

  return data;
}
