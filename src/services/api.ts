const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3002';

export interface MBTIResult {
  id?: number;
  mbti: string;
  zodiac: string;
  title?: string;
  description?: string;
  humor_tips?: string[];
  similar_celebrities?: {
    name: string;
    quote: string;
  }[];
  created_at?: string;
}

export const api = {
  async saveResult(result: Omit<MBTIResult, 'id' | 'created_at'>): Promise<MBTIResult> {
    const response = await fetch(`${API_BASE_URL}/api/results`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(result),
    });
    
    if (!response.ok) {
      throw new Error('Failed to save result');
    }
    
    return response.json();
  },

  async getResults(mbti?: string, zodiac?: string): Promise<MBTIResult[]> {
    const params = new URLSearchParams();
    if (mbti) params.append('mbti', mbti);
    if (zodiac) params.append('zodiac', zodiac);
    
    const response = await fetch(`${API_BASE_URL}/api/results?${params}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch results');
    }
    
    return response.json();
  },

  async getResultById(id: number): Promise<MBTIResult> {
    const response = await fetch(`${API_BASE_URL}/api/results/${id}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch result');
    }
    
    return response.json();
  },

  async getStats(): Promise<{
    total: number;
    breakdown: { mbti: string; zodiac: string; count: number; last_result: string }[];
  }> {
    const response = await fetch(`${API_BASE_URL}/api/stats`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch stats');
    }
    
    return response.json();
  },

  async healthCheck(): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/health`);
      return response.ok;
    } catch {
      return false;
    }
  },
};
