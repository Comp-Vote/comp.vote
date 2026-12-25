module.exports = {
  future: {
    webpack5: false,
  },
  // Temporary, so browsers don't cache it and /delegate can come back
  redirects: async () => [
    { source: "/delegate", destination: "/", permanent: false },
  ],
};
