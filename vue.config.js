/* eslint-disable no-inline-comments */
const pages = {
    index: {
        entry: 'src/main.js',
        template: "public/index.html",
        filename: "index.html"
    },
    other: {
      entry: 'src/other.js',
      template: "public/other.html",
      filename: "other.html"
    }
};

module.exports = {
  publicPath: "/",
  pages
};
