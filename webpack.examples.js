const path = require('path');

const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const { merge } = require('webpack-merge');

const common = require('./webpack.common.js');

const createExampleConfig = (folder, name, root = false) => merge(common, {
    mode: 'development',
    entry: `./examples/${folder}/main.js`,
    module: {
        rules: [
            {
                test: /\.hbs$/,
                loader: 'html-loader',
                options: {
                    sources: false
                }
            },
            {
                test: /\.css$/,
                use: [MiniCssExtractPlugin.loader, 'css-loader']
            }
        ]
    },
    plugins: [
        new HtmlWebpackPlugin({
            title: root ? 'Transformer.js' : `${name} Example`,
            template: `./examples/${folder}/index.hbs`,
            filename: 'index.html',
            inject: 'head',
            scriptLoading: 'blocking'
        }),
        new MiniCssExtractPlugin({
            filename: `${name}.css`
        })
    ],
    output: {
        path: path.resolve(__dirname, root ? 'dist' : `dist/${name}`),
        filename: `${name}.js`
    },
    devServer: {
        static: {
            directory: path.resolve(__dirname, 'dist')
        }
    }
});

module.exports = [
    createExampleConfig('index', 'index', true),
    createExampleConfig('basic-example', 'basic'),
    createExampleConfig('custom-example', 'custom'),
    createExampleConfig('hammerjs-example', 'hammerjs'),
    createExampleConfig('nested-example', 'nested')
];
