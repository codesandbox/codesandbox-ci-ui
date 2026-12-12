module.exports = {
  async redirects() {
    // CodeSandbox CI is deprecated: send every old link (status pages,
    // setup page, package links) to the deprecation notice.
    return [
      {
        source: '/:path((?!static/|_next/|robots\\.txt$).+)',
        destination: '/',
        permanent: false,
      },
    ];
  },
};
