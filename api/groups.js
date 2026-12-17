export default async function handler(req, res) {
  // CORS-headere så den fungerer knirkefritt i nettleser og mobil
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const redisUrl = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

  if (!redisUrl || !redisToken) {
    return res.status(500).json({ error: 'Database not configured on Vercel' });
  }

  const redisCommand = async (commandArray) => {
    const response = await fetch(redisUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${redisToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(commandArray)
    });
    const data = await response.json();
    return data.result;
  };

  const rawCode = req.query.code || req.body?.code || '';
  const code = String(rawCode).trim().toUpperCase().replace(/[^A-Z0-9]/g, '');

  if (!code || code.length < 4 || code.length > 10) {
    return res.status(400).json({ error: 'Invalid group code' });
  }

  const key = `topshelf:group:${code}`;

  try {
    // Hent eksisterende gruppe
    const rawGroup = await redisCommand(['GET', key]);
    let group = rawGroup ? JSON.parse(rawGroup) : null;

    if (req.method === 'GET') {
      if (!group) {
        return res.status(404).json({ error: 'Group not found' });
      }
      return res.status(200).json(group);
    }

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
      const incomingName = String(body.name || '').trim().slice(0, 32);
      const member = body.member;

      if (!group) {
        group = {
          code,
          name: incomingName || `Group ${code}`,
          createdAt: new Date().toISOString().slice(0, 10),
          members: []
        };
      } else if (incomingName && !group.name) {
        group.name = incomingName;
      }

      if (member && member.name) {
        const cleanMemberName = String(member.name).trim().slice(0, 20);
        const dateKey = String(member.dateKey || new Date().toISOString().slice(0, 10));
        const score = Number(member.score) || 0;
        const scoredCount = Number(member.scoredCount) || 0;

        if (!Array.isArray(group.members)) {
          group.members = [];
        }

        // Finn eksisterende medlem basert på navn
        const existingIdx = group.members.findIndex(
          (m) => String(m.name || '').trim().toLowerCase() === cleanMemberName.toLowerCase()
        );

        const updatedMember = {
          id: existingIdx >= 0 ? (group.members[existingIdx].id || cleanMemberName.toLowerCase()) : cleanMemberName.toLowerCase(),
          name: cleanMemberName,
          score,
          scoredCount,
          dateKey,
          updatedAt: Date.now()
        };

        if (existingIdx >= 0) {
          // Oppdater poeng hvis samme dag og ny score er høyere, eller hvis ny dag
          const old = group.members[existingIdx];
          if (old.dateKey !== dateKey || score >= (Number(old.score) || 0)) {
            group.members[existingIdx] = updatedMember;
          }
        } else {
          group.members.push(updatedMember);
        }
      }

      // Lagre tilbake i Redis (beholder gruppa i 90 dager uten aktivitet)
      await redisCommand(['SET', key, JSON.stringify(group), 'EX', String(60 * 60 * 24 * 90)]);

      return res.status(200).json(group);
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error', detail: String(err?.message || err) });
  }
}
