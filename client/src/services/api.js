import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
});

export async function fetchUser(username) {
  const response = await api.get(`/github/${encodeURIComponent(username)}`);
  return response.data;
}

export async function fetchRepoDetails(username, repoName) {
  const response = await api.get(
    `/github/${encodeURIComponent(username)}/repos/${encodeURIComponent(repoName)}`
  );
  return response.data;
}
