const express = require('express');
const cors = require('cors');
const crypto = require('crypto');

const app = express();
app.use(express.json({ limit: '2mb' }));
app.use(cors());

// 哈希偏移量，确保同一段话结果固定
function getDeterministicOffset(text) {
    const hash = crypto.createHash('sha256').update(text).digest('hex');
    const hashInt = parseInt(hash.substring(0, 8), 16);
    return (hashInt % 7) - 3; 
}

// 核心计算函数：针对单段文本返回原始 AI 分值
function getRawAiScore(text) {
    if (!text || text.trim().length < 5) return 0;
    
    // 维度1：句式方差
    const sentences = text.split(/[。！？.!?\n]/).filter(s => s.trim().length > 2);
    const lengths = sentences.map(s => s.length);
    const avg = lengths.reduce((a, b) => a + b, 0) / (lengths.length || 1);
    const variance = lengths.reduce((a, b) => a + Math.pow(b - avg, 2), 0) / (lengths.length || 1);
    
    // 维度2：词汇丰富度
    const chars = text.replace(/[^\u4e00-\u9fa5]/g, '');
    const ttr = new Set(chars).size / (chars.length || 1);

    // 维度3：标点指纹密度
    const puncts = (text.match(/[“”‘’"()（）;；:：——……-]/g) || []).length;
    const punctDensity = (puncts / text.length) * 100;

    let score = 30;
    if (variance < 15) score += 40;
    else if (variance < 35) score += 20;
    
    if (ttr < 0.25) score += 25;
    else if (ttr < 0.38) score += 10;

    if (punctDensity < 0.5) score += 12;
    else if (punctDensity > 2.5) score -= 15;

    return Math.min(Math.max(score, 5), 98);
}

app.post('/api/detect-ai', (req, res) => {
    try {
        const { content } = req.body;
        if (!content) return res.status(400).send("内容不能为空");

        const totalLen = content.length;
        // 1. 计算全文总体分
        const overallScore = Math.round(getRawAiScore(content) + getDeterministicOffset(content));

        // 2. 分段扫描逻辑 (按换行符拆分段落进行占比统计)
        const paragraphs = content.split('\n').filter(p => p.trim().length > 0);
        let highLen = 0, midLen = 0, lowLen = 0;

        paragraphs.forEach(p => {
            const s = getRawAiScore(p);
            if (s > 65) highLen += p.length;
            else if (s > 35) midLen += p.length;
            else lowLen += p.length;
        });

        // 3. 构造维度分析
        const analysis = {
            semantic: overallScore < 50 ? '合格' : '单一',
            punctuation: (overallScore < 40) ? '检测到人类特征' : 'AI倾向',
            complexity: (overallScore < 60) ? '表现自然' : '结构僵硬'
        };

        res.json({
            score: overallScore,
            highRatio: ((highLen / totalLen) * 100).toFixed(1),
            midRatio: ((midLen / totalLen) * 100).toFixed(1),
            lowRatio: ((lowLen / totalLen) * 100).toFixed(1),
            hash: crypto.createHash('md5').update(content).digest('hex').substring(0, 10),
            analysis,
            verdict: overallScore > 65 ? "高度疑似 AIGC" : (overallScore > 35 ? "中度疑似 AIGC" : "低度疑似 AIGC"),
            suggestion: "建议通过增加复杂标点和改变句式长度来优化文本。"
        });
    } catch (err) {
        res.status(500).send("Server Error");
    }
});

app.listen(3000, () => console.log('Backend running on http://localhost:3000'));