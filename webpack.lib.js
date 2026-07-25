const { merge } = require('webpack-merge');
const common = require('./webpack.common.js');

module.exports = merge(common, {
    mode: 'production',
    entry: {
        transformer: './src/index.js'
    },
    optimization: {
        minimize: false
    },
    output: {
        clean: true,
        globalObject: "typeof self !== 'undefined' ? self : this",
        library: {
            name: 'Transformer',
            type: 'umd'
        }
    }
});
