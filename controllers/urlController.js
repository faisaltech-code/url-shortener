const shortid = require("shortid");
const db = require("../models/db");

exports.shortenUrl = (req, res) => {
  const { longUrl } = req.body;

  if (!longUrl) {
    return res.status(400).json({
      message: "URL is required",
    });
  }

  const shortCode = shortid.generate();

  db.run(
    `INSERT INTO urls (shortCode, longUrl) VALUES (?, ?)`,
    [shortCode, longUrl],
    function (err) {
      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      const shortUrl = `http://localhost:5000/${shortCode}`;

      res.json({
        shortUrl,
      });
    }
  );
};

exports.redirectUrl = (req, res) => {
  const { code } = req.params;

  db.get(
    `SELECT longUrl FROM urls WHERE shortCode = ?`,
    [code],
    (err, row) => {
      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      if (!row) {
        return res.status(404).send("URL not found");
      }

      res.redirect(row.longUrl);
    }
  );
};