
module.exports = {
  platform: "gitlab",
  endpoint: "https://gitlab.com/api/v4/",

  // Repositories managed by this Renovate instance
  repositories: [
    "hamoudiayoub891/travelo-app",
    "hamoudiayoub891/travelo-gitops"
  ],

  // Do not scan every repository accessible to the token
  autodiscover: false,

  // Use a GitHub token to avoid API rate limits
  // when retrieving changelogs, if configured.
};
