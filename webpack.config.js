const path = require("path");
const nodeExternals = require("webpack-node-externals");

module.exports = {
  entry: "./index.js",  // your backend entry file
  target: "node",           // important: tells webpack we’re bundling for Node.js
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "server.bundle.js"
  },
  externals: [nodeExternals()], // keeps node_modules out of bundle
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: ["@babel/preset-env"]
          }
        }
      }
    ]
  }
};
