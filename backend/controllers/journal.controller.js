import db from "../db.js";
import { analyzeText } from "../services/llmService.js";

export const createJournal = (req, res) => {

  console.log("BODY RECEIVED:", req.body);

  const { userId, ambience, text } = req.body;

  const sql =
    "INSERT INTO journal_entries (userId, ambience, text) VALUES (?, ?, ?)";

  db.run(sql, [userId, ambience, text], function (err) {

    if (err) {
      console.log("SQL ERROR:", err);
      return res.status(500).json(err);
    }

    console.log("INSERTED ID:", this.lastID);

    res.json({
      message: "Journal entry saved",
      id: this.lastID
    });
  });
};

export const getEntries = (req, res) => {
  const { userId } = req.params;

  db.all(
    "SELECT * FROM journal_entries WHERE userId = ?",
    [userId],
    (err, rows) => {
      if (err) return res.status(500).json(err);

      res.json(rows);
    }
  );
};

export const analyzeJournal = async (req, res) => {

  try {

    const { id, text } = req.body;

    const result = await analyzeText(text);

    const { emotion, keywords, summary } = result;

    const sql = `
      UPDATE journal_entries
      SET emotion = ?, keywords = ?, summary = ?
      WHERE id = ?
    `;

    db.run(
      sql,
      [emotion, JSON.stringify(keywords), summary, id],
      function (err) {

        if (err) {
          console.log("UPDATE ERROR:", err);
          return res.status(500).json(err);
        }

        res.json({
          message: "Analysis saved",
          analysis: result
        });
      }
    );

  } catch (error) {

    console.error("LLM ERROR:", error.response?.data || error.message);

    res.status(500).json({
      error: "LLM analysis failed",
      details: error.response?.data || error.message
    });

  }
};

export const getInsights = (req, res) => {

  const { userId } = req.params;

  const query = `
    SELECT 
      COUNT(*) as totalEntries,
      
      (SELECT emotion 
       FROM journal_entries 
       WHERE userId=? AND emotion IS NOT NULL
       GROUP BY emotion 
       ORDER BY COUNT(*) DESC 
       LIMIT 1) as topEmotion,

      (SELECT ambience 
       FROM journal_entries 
       WHERE userId=? 
       GROUP BY ambience 
       ORDER BY COUNT(*) DESC 
       LIMIT 1) as mostUsedAmbience

    FROM journal_entries
    WHERE userId=?;
  `;

  db.get(query, [userId, userId, userId], (err, row) => {

    if (err) {
      console.log("INSIGHTS ERROR:", err);
      return res.status(500).json(err);
    }

    // Get recent keywords
    const keywordQuery = `
      SELECT keywords 
      FROM journal_entries
      WHERE userId=? AND keywords IS NOT NULL
      ORDER BY created_at DESC
      LIMIT 5
    `;

    db.all(keywordQuery, [userId], (err, keywordRows) => {

      if (err) return res.status(500).json(err);

      let keywords = [];

      keywordRows.forEach(r => {
        try {
          const arr = JSON.parse(r.keywords);
          keywords.push(...arr);
        } catch {}
      });

      res.json({
        totalEntries: row.totalEntries,
        topEmotion: row.topEmotion,
        mostUsedAmbience: row.mostUsedAmbience,
        recentKeywords: [...new Set(keywords)]
      });

    });

  });

};