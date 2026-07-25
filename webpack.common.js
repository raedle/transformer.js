const path = require('path');

// package configuration
const pkg = require('./package.json');

// webpack
const webpack = require('webpack');

module.exports = {
    module: {
        rules: [
            {
                enforce: "pre",
                test: /\.js$/,
                exclude: /node_modules/,
                loader: "eslint-loader",
            },
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: ['@babel/preset-env']
                    }
                }
            }
        ]
    },
    externals: ['hammerjs'],
    plugins: [
        // Transformer.version returns the literal string '{{PKG_VERSION}}' unless this
        // substitution runs. `pkg` was already required here and left unused -- the
        // mechanism was wired half-way and abandoned.
        new webpack.DefinePlugin({
            PKG_VERSION: JSON.stringify(pkg.version)
        })
    ],
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: '[name].js',
        library: 'Transformer',
        libraryTarget: 'umd'
    }
};
