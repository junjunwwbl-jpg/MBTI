import postgres from 'postgres';
import dotenv from 'dotenv';

dotenv.config();

const sql = postgres(process.env.DATABASE_URL!, {
  ssl: 'require',
});

async function initDatabase() {
  console.log('Initializing database...');
  
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS mbti_results (
        id SERIAL PRIMARY KEY,
        mbti VARCHAR(4) NOT NULL,
        zodiac VARCHAR(20) NOT NULL,
        title VARCHAR(100),
        description TEXT,
        humor_tips TEXT[],
        similar_celebrities JSONB,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;
    
    console.log('Table mbti_results created successfully');
    
    await sql`
      CREATE INDEX IF NOT EXISTS idx_mbti_results_mbti ON mbti_results(mbti)
    `;
    await sql`
      CREATE INDEX IF NOT EXISTS idx_mbti_results_zodiac ON mbti_results(zodiac)
    `;
    
    console.log('Indexes created successfully');
    
    const count = await sql`SELECT COUNT(*) FROM mbti_results`;
    console.log(`Current records in database: ${count[0].count}`);
    
  } catch (error) {
    console.error('Database initialization failed:', error);
    process.exit(1);
  } finally {
    await sql.end();
  }
  
  console.log('Database initialization completed!');
  process.exit(0);
}

initDatabase();
