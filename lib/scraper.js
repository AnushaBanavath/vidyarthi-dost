import axios from "axios";
import * as cheerio from "cheerio";

export async function scrapeIndustryData() {
  try {
    const { data } = await axios.get(
      "https://news.ycombinator.com/jobs",
      { timeout: 10000 }
    );

    const $ = cheerio.load(data);

    let jobs = [];

    $(".titleline > a").each((i, el) => {
      if (i < 30) jobs.push($(el).text());
    });

    return JSON.stringify({ jobs });

  } catch {
    return JSON.stringify({
      jobs: [
        "Software Engineer",
        "AI Engineer",
        "Backend Developer",
        "Frontend Developer",
        "Data Scientist",
      ],
    });
  }
}