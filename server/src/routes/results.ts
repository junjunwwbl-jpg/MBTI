import { Router } from 'express';
import sql from '../db/index.js';

const router = Router();

router.post('/results', async (req, res) => {
  try {
    const { mbti, zodiac, title, description, humorTips, similarCelebrities } = req.body;
    
    if (!mbti || !zodiac) {
      return res.status(400).json({ error: 'MBTI and zodiac are required' });
    }
    
    const result = await sql`
      INSERT INTO mbti_results (mbti, zodiac, title, description, humor_tips, similar_celebrities)
      VALUES (${mbti}, ${zodiac}, ${title || null}, ${description || null}, ${humorTips || null}, ${similarCelebrities || null})
      RETURNING *
    `;
    
    res.status(201).json(result[0]);
  } catch (error) {
    console.error('Error saving result:', error);
    res.status(500).json({ error: 'Failed to save result' });
  }
});

router.get('/results', async (req, res) => {
  try {
    const mbti = req.query.mbti as string | undefined;
    const zodiac = req.query.zodiac as string | undefined;
    
    let results;
    if (mbti && zodiac) {
      results = await sql`
        SELECT * FROM mbti_results 
        WHERE mbti = ${mbti} AND zodiac = ${zodiac}
        ORDER BY created_at DESC
        LIMIT 10
      `;
    } else if (mbti) {
      results = await sql`
        SELECT * FROM mbti_results 
        WHERE mbti = ${mbti}
        ORDER BY created_at DESC
        LIMIT 10
      `;
    } else if (zodiac) {
      results = await sql`
        SELECT * FROM mbti_results 
        WHERE zodiac = ${zodiac}
        ORDER BY created_at DESC
        LIMIT 10
      `;
    } else {
      results = await sql`
        SELECT * FROM mbti_results 
        ORDER BY created_at DESC
        LIMIT 50
      `;
    }
    
    res.json(results);
  } catch (error) {
    console.error('Error fetching results:', error);
    res.status(500).json({ error: 'Failed to fetch results' });
  }
});

router.get('/results/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const result = await sql`
      SELECT * FROM mbti_results WHERE id = ${id}
    `;
    
    if (result.length === 0) {
      return res.status(404).json({ error: 'Result not found' });
    }
    
    res.json(result[0]);
  } catch (error) {
    console.error('Error fetching result:', error);
    res.status(500).json({ error: 'Failed to fetch result' });
  }
});

router.get('/stats', async (req, res) => {
  try {
    const stats = await sql`
      SELECT 
        mbti,
        zodiac,
        COUNT(*) as count,
        MAX(created_at) as last_result
      FROM mbti_results
      GROUP BY mbti, zodiac
      ORDER BY count DESC
      LIMIT 20
    `;
    
    const totalResults = await sql`SELECT COUNT(*) as total FROM mbti_results`;
    
    res.json({
      total: totalResults[0].total,
      breakdown: stats
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

export default router;
