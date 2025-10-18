const { transformText } = require("../services/openaiSdk");
const { fetchContentUrl } = require("../services/scrapper");

async function transformController(req, res) {
  try {
    const { text, mode, url } = req.body;

    if (!mode) {
      return res.status(400).json({ error: "Mode is required" });
    }
    let content = text;

    if (url) {
      content = await fetchContentUrl(url);
    }

    if (!content || content?.trim().length === 0) {
      return res.status(400).json({ error: "Text or url is required" });
    }

    const result = await transformText(content, mode);
    return res.status(200).json({
      transformText: result,
      originalLength: content?.length,
      transformTextLength: result?.length,
      mode,
      sourceUrl: url || "",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json(`Failed to transform text ${error.message}`);
  }
}

module.exports = { transformController };
