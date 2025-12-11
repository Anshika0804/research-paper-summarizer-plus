// // const path = require("path");
// // const HtmlWebpackPlugin = require("html-webpack-plugin");

// // module.exports = {
// //   entry: "./src/index.js",
// //   output: {
// //     path: path.resolve(__dirname, "dist"),
// //     filename: "bundle.js",
// //     clean: true,
// //   },
// //   module: {
// //     rules: [
// //       {
// //         test: /\.(js|jsx)$/,
// //         exclude: /node_modules/,
// //         use: {
// //           loader: "babel-loader",
// //         },
// //       },
// //     ],
// //   },
// //   resolve: {
// //     extensions: [".js", ".jsx"],
// //   },
// //   plugins: [
// //     new HtmlWebpackPlugin({
// //       template: "./public/index.html",
// //     }),
// //   ],
// //   devServer: {
// //     static: {
// //       directory: path.join(__dirname, "public"),
// //     },
// //     port: 3000,
// //     hot: true,
// //     open: true,
// //   },
// //   mode: "development",
// // };



// const path = require("path");
// const HtmlWebpackPlugin = require("html-webpack-plugin");

// module.exports = {
//   entry: "./src/index.js",
//   output: {
//     path: path.resolve(__dirname, "dist"),
//     filename: "bundle.js",
//     clean: true,
//   },
//   module: {
//     rules: [
//       {
//         test: /\.(js|jsx)$/,      // <--- IMPORTANT
//         exclude: /node_modules/,
//         use: {
//           loader: "babel-loader"
//         }
//       }
//     ]
//   },
//   resolve: {
//     extensions: [".js", ".jsx"]  // <--- IMPORTANT
//   },
//   plugins: [
//     new HtmlWebpackPlugin({
//       template: "./public/index.html",
//     }),
//   ],
//   devServer: {
//     port: 3000,
//     hot: true,
//     open: true
//   }
// };


const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  entry: "./src/index.js",
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.js",
    clean: true,
  },
  module: {
    rules: [
      // Babel for JS/JSX
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
        },
      },
      // CSS loader for Bootstrap / custom CSS
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"], // <-- handles CSS imports
      },
      // Optional: file loader for images/fonts
      {
        test: /\.(png|jpg|jpeg|gif|svg|woff|woff2|eot|ttf|otf)$/i,
        type: "asset/resource",
      },
    ],
  },
  resolve: {
    extensions: [".js", ".jsx", ".css"], // include .css
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./public/index.html",
    }),
  ],
  devServer: {
    static: {
      directory: path.join(__dirname, "public"),
    },
    port: 3000,
    hot: true,
    open: true,
  },
  mode: "development",
};
