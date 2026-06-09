const { Octokit } = require('@octokit/rest');

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
});

const USER_FIELDS = [
  'login', 'avatar_url', 'name', 'bio',
  'public_repos', 'followers', 'following',
  'html_url', 'blog', 'location', 'company', 'created_at',
];

const REPO_FIELDS = [
  'id', 'name', 'full_name', 'description',
  'html_url', 'language', 'stargazers_count',
  'forks_count', 'open_issues_count', 'updated_at',
];

function pick(obj, fields) {
  const result = {};
  for (const key of fields) {
    if (key in obj) result[key] = obj[key];
  }
  return result;
}

function getRetryAfterMinutes(error) {
  const resetEpoch = error.response?.headers?.['x-ratelimit-reset'];
  if (!resetEpoch) return null;
  const seconds = Number(resetEpoch) - Math.floor(Date.now() / 1000);
  return Math.ceil(seconds / 60);
}

async function getUserAndRepos(username) {
  let userResponse;
  try {
    userResponse = await octokit.rest.users.getByUsername({ username });
  } catch (err) {
    if (err.status === 404) {
      const notFound = new Error('User not found');
      notFound.type = 'NOT_FOUND';
      notFound.status = 404;
      throw notFound;
    }
    if (err.status === 403) {
      const rateLimited = new Error(
        `GitHub API rate limit exceeded. Try again in approximately ${getRetryAfterMinutes(err)} minutes.`
      );
      rateLimited.type = 'RATE_LIMITED';
      rateLimited.status = 403;
      rateLimited.retryAfterMinutes = getRetryAfterMinutes(err);
      throw rateLimited;
    }
    if (err.name === 'HttpError') {
      const apiError = new Error('GitHub API request failed');
      apiError.type = 'API_ERROR';
      apiError.status = err.status || 502;
      throw apiError;
    }
    const networkError = new Error('GitHub API is temporarily unavailable');
    networkError.type = 'NETWORK_ERROR';
    networkError.status = 502;
    throw networkError;
  }

  let reposResponse;
  try {
    reposResponse = await octokit.rest.repos.listForUser({
      username,
      per_page: 100,
      sort: 'updated',
      direction: 'desc',
    });
  } catch (err) {
    if (err.name === 'HttpError') {
      const apiError = new Error('GitHub API request failed');
      apiError.type = 'API_ERROR';
      apiError.status = err.status || 502;
      throw apiError;
    }
    const networkError = new Error('GitHub API is temporarily unavailable');
    networkError.type = 'NETWORK_ERROR';
    networkError.status = 502;
    throw networkError;
  }

  return {
    user: pick(userResponse.data, USER_FIELDS),
    repos: reposResponse.data.map((repo) => pick(repo, REPO_FIELDS)),
  };
}

async function getRepoDetails(username, repoName) {
  try {
    const [repo, languages] = await Promise.all([
      octokit.rest.repos.get({ owner: username, repo: repoName }),
      octokit.rest.repos.listLanguages({ owner: username, repo: repoName }),
    ]);

    return {
      default_branch: repo.data.default_branch,
      open_issues_count: repo.data.open_issues_count,
      watchers_count: repo.data.watchers_count,
      forks_count: repo.data.forks_count,
      languages: languages.data,
    };
  } catch (err) {
    if (err.status === 404) {
      const notFound = new Error('Repository not found');
      notFound.type = 'NOT_FOUND';
      notFound.status = 404;
      throw notFound;
    }
    if (err.name === 'HttpError') {
      const apiError = new Error('GitHub API request failed');
      apiError.type = 'API_ERROR';
      apiError.status = err.status || 502;
      throw apiError;
    }
    const networkError = new Error('GitHub API is temporarily unavailable');
    networkError.type = 'NETWORK_ERROR';
    networkError.status = 502;
    throw networkError;
  }
}

module.exports = { getUserAndRepos, getRepoDetails };
