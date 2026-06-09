const { Router } = require('express');
const cacheService = require('../services/cacheService');
const githubService = require('../services/githubService');

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

router.get('/github/:username', async (req, res) => {
  const { username } = req.params;
  const cacheKey = cacheService.generateKey(username);

  const cached = cacheService.get(cacheKey);
  if (cached) {
    return res.json(cached);
  }

  try {
    const data = await githubService.getUserAndRepos(username);
    cacheService.set(cacheKey, data);
    res.json(data);
  } catch (err) {
    switch (err.type) {
      case 'NOT_FOUND':
        return res.status(404).json({ error: 'User not found', status: 404 });
      case 'RATE_LIMITED':
        return res.status(403).json({
          error: err.message,
          status: 403,
          retryAfterMinutes: err.retryAfterMinutes,
        });
      case 'NETWORK_ERROR':
        return res.status(502).json({ error: err.message, status: 502 });
      case 'API_ERROR':
        return res.status(err.status).json({ error: err.message, status: err.status });
      default:
        console.error('Unexpected error:', err);
        return res.status(500).json({ error: 'Internal server error', status: 500 });
    }
  }
});

router.get('/github/:username/repos/:repoName', async (req, res) => {
  const { username, repoName } = req.params;
  const cacheKey = `repo:${username}:${repoName}`;

  const cached = cacheService.get(cacheKey);
  if (cached) {
    return res.json(cached);
  }

  try {
    const data = await githubService.getRepoDetails(username, repoName);
    cacheService.set(cacheKey, data);
    res.json(data);
  } catch (err) {
    switch (err.type) {
      case 'NOT_FOUND':
        return res.status(404).json({ error: 'Repository not found', status: 404 });
      case 'API_ERROR':
        return res.status(err.status).json({ error: err.message, status: err.status });
      case 'NETWORK_ERROR':
        return res.status(502).json({ error: err.message, status: 502 });
      default:
        console.error('Unexpected error:', err);
        return res.status(500).json({ error: 'Internal server error', status: 500 });
    }
  }
});

module.exports = router;
