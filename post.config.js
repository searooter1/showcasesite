//post.config.js enables our autoprefixer

const autoprefixer = require('autoprefixer');
const postcssPresetEnv = require('postcss-preset-env')

modules.exports = {
    plugins: {
        'postcss-preset-env': {
            stage: 2,
            features: {
                'nesting-rules': true,
            }
        },
        autoprefixer: {}
    }
};