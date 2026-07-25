const { merge } = require('webpack-merge');
const common = require('./webpack.common.js');

module.exports = merge(common, {
    mode: 'development',
    entry: {
        transformer: './src/index.js'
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
