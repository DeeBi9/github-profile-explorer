import useGithub from './hooks/useGithub';
import SearchBar from './components/SearchBar';
import ProfileCard from './components/ProfileCard';
import RepoList from './components/RepoList';
import LoadingState from './components/LoadingState';
import ErrorState from './components/ErrorState';

export default function App() {
  const { user, repos, loading, error, searchUser } = useGithub();

  const hasResult = user || loading || error;

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">GitHub Profile Explorer</h1>
      </header>

      <main className="app-main">
        <SearchBar onSearch={searchUser} loading={loading} />

        {!hasResult && (
          <p className="welcome-message">Search for a GitHub user to get started.</p>
        )}

        {error && <ErrorState error={error} onRetry={() => searchUser(user?.login)} />}

        {loading && <LoadingState />}

        {user && !loading && <ProfileCard user={user} />}

        {user && !loading && <RepoList repos={repos} />}
      </main>
    </div>
  );
}
