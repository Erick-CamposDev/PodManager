import fs from "fs";
import path from "path";
import Podcast from "../models/podcastModel";

const dataPath = path.join(__dirname, "../repositories/podcasts.json");

export default async function getPodcastJson(): Promise<Podcast[]> {
  const rawData = fs.readFileSync(dataPath);
  let json = JSON.parse(rawData.toString());

  return json;
}
