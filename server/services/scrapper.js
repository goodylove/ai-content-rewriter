const axios = require("axios");
const cheerio = require("cheerio");

async function fetchContentUrl(url) {
  try {
    const response = await axios.get(url, {
      timeout: 10000,
      headers: { "User-Agent": "Mozilla/5.0" },
    }); 

    const $ = cheerio.load(response.data);
    $("script,style,nav,header,footer,aside").remove();

    const title = $("title").text() || "";
    const metaDescription = $("meta[name='description']").attr("content") || "";
    const bodyText = $("body").text().replace(/\s+/g, " a").trim();

    return `${title}\n\n${metaDescription}\n\n${bodyText}\n\n`.substring(
      0,
      15000
    );
  } catch (error) {
    throw new Error(`Failed to fetch url: ${error.message}`);
  }
}

module.exports = { fetchContentUrl };
