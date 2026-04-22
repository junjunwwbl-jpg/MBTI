import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3002;

// 使用内存存储（临时测试用）
let results: any[] = [];
let idCounter = 1;

app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true,
}));
app.use(express.json());

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 保存测试结果
app.post('/api/results', async (req, res) => {
  try {
    const { mbti, zodiac, title, description, humorTips, similarCelebrities } = req.body;
    
    if (!mbti || !zodiac) {
      return res.status(400).json({ error: 'MBTI and zodiac are required' });
    }
    
    const result = {
      id: idCounter++,
      mbti,
      zodiac,
      title,
      description,
      humor_tips: humorTips,
      similar_celebrities: similarCelebrities,
      created_at: new Date().toISOString()
    };
    
    results.push(result);
    
    console.log('Saved result:', result);
    res.status(201).json(result);
  } catch (error) {
    console.error('Error saving result:', error);
    res.status(500).json({ error: 'Failed to save result' });
  }
});

// 查询测试结果
app.get('/api/results', async (req, res) => {
  try {
    const mbti = req.query.mbti as string | undefined;
    const zodiac = req.query.zodiac as string | undefined;
    
    let filteredResults = [...results];
    
    if (mbti) {
      filteredResults = filteredResults.filter(r => r.mbti === mbti);
    }
    if (zodiac) {
      filteredResults = filteredResults.filter(r => r.zodiac === zodiac);
    }
    
    // 按创建时间倒序，取前 50 条
    filteredResults.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    res.json(filteredResults.slice(0, 50));
  } catch (error) {
    console.error('Error fetching results:', error);
    res.status(500).json({ error: 'Failed to fetch results' });
  }
});

// 获取单个结果
app.get('/api/results/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const result = results.find(r => r.id === id);
    
    if (!result) {
      return res.status(404).json({ error: 'Result not found' });
    }
    
    res.json(result);
  } catch (error) {
    console.error('Error fetching result:', error);
    res.status(500).json({ error: 'Failed to fetch result' });
  }
});

// 获取统计
app.get('/api/stats', async (req, res) => {
  try {
    const stats: any = {};
    results.forEach(r => {
      const key = `${r.mbti}-${r.zodiac}`;
      if (!stats[key]) {
        stats[key] = { mbti: r.mbti, zodiac: r.zodiac, count: 0, last_result: r.created_at };
      }
      stats[key].count++;
      if (new Date(r.created_at) > new Date(stats[key].last_result)) {
        stats[key].last_result = r.created_at;
      }
    });
    
    res.json({
      total: results.length,
      breakdown: Object.values(stats).sort((a, b) => b.count - a.count).slice(0, 20)
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

app.listen(PORT, () => {
  console.log(`Test backend server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
  console.log('Note: Using in-memory storage for testing');
});
