import fs from "fs";
import path from "path";
import Podcast from "../models/podcastModel";

const dataPath = path.join(__dirname, "../repositories/podcasts.json");

export default async function getPodcastJson(
  podcastName?: string,
): Promise<Podcast[]> {
  const rawData = fs.readFileSync(dataPath);
  let json = JSON.parse(rawData.toString());

  if (podcastName) {
    json = json.filter((podcast: Podcast) => podcast.podcast === podcastName);
  }

  return json;
}
