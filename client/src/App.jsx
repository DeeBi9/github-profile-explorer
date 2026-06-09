import useGithub from './hooks/useGithub';
import useRecentSearches from './hooks/useRecentSearches';
import SearchBar from './components/SearchBar';
import ProfileCard from './components/ProfileCard';
import RepoList from './components/RepoList';
import ErrorState from './components/ErrorState';
import RecentSearches from './components/RecentSearches';
import LanguageChart from './components/LanguageChart';
import SkeletonProfile from './components/SkeletonProfile';
import SkeletonRepoCard from './components/SkeletonRepoCard';

export default function App() {
  const {
    user,
    repos,
    displayedRepos,
    hasMore,
    loading,
    error,
    sortKey,
    sortOrder,
    expandedRepoName,
    loadingDetails,
    searchUser,
    setSortKey,
    setSortOrder,
    expandRepo,
    collapseRepo,
    loadMore,
  } = useGithub();

  const [recentSearches, addRecentSearch, clearRecentSearches] = useRecentSearches();

  function handleSearch(username) {
    searchUser(username);
    addRecentSearch(username);
  }

  function handleRetry() {
    if (user) searchUser(user.login);
  }

  const hasResult = user || loading || error;

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">GitHub Profile Explorer</h1>
      </header>

      <main className="app-main">
        <SearchBar onSearch={handleSearch} loading={loading} />

        <RecentSearches
          searches={recentSearches}
          onSelect={handleSearch}
          onClear={clearRecentSearches}
        />

        {!hasResult && (
          <p className="welcome-message">Search for a GitHub user to get started.</p>
        )}

        {error && <ErrorState error={error} onRetry={handleRetry} />}

        {loading && (
          <>
            <SkeletonProfile />
            <SkeletonRepoCard />
            <SkeletonRepoCard />
            <SkeletonRepoCard />
          </>
        )}

        {user && !loading && <ProfileCard user={user} />}

        {user && !loading && (
          <RepoList
            repos={displayedRepos}
            allRepos={repos}
            hasMore={hasMore}
            sortKey={sortKey}
            sortOrder={sortOrder}
            onSortKeyChange={setSortKey}
            onSortOrderChange={setSortOrder}
            onLoadMore={loadMore}
            expandedRepoName={expandedRepoName}
            loadingDetails={loadingDetails}
            onExpand={expandRepo}
            onCollapse={collapseRepo}
          />
        )}

        {user && !loading && <LanguageChart repos={repos} />}
      </main>
    </div>
  );
}
