const path = require('path')

function addStyleResource(rule) {
  rule
    .use('style-resource')
    .loader('style-resources-loader')
    .options({
      patterns: [
        path.resolve(__dirname, './src/styles/_mixins.scss'),
        path.resolve(__dirname, './src/styles/_variables.scss')
      ]
    })
}

module.exports = {
  publicPath: '/',
  
  outputDir: 'dist',
  
  assetsDir: 'static',
  
  lintOnSave: process.env.NODE_ENV === 'development',
  
  productionSourceMap: false,
  
  devServer: {
    port: 8888,
    open: true,
    overlay: {
      warnings: false,
      errors: true
    },
    proxy: {
      '/admin': {
        target: process.env.VUE_APP_URL || 'http://localhost:8080',
        changeOrigin: true,
        ws: true
      }
    }
  },
  
  configureWebpack: {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        '@views': path.resolve(__dirname, './src/views'),
        '@components': path.resolve(__dirname, './src/components'),
        '@utils': path.resolve(__dirname, './src/utils'),
        '@api': path.resolve(__dirname, './src/api'),
        '@store': path.resolve(__dirname, './src/store'),
        '@assets': path.resolve(__dirname, './src/assets')
      }
    }
  },
  
  chainWebpack(config) {
    config.plugins.delete('preload')
    config.plugins.delete('prefetch')
    
    config.module
      .rule('svg')
      .exclude.add(path.resolve(__dirname, './src/icons'))
      .end()
    
    config.module
      .rule('icons')
      .test(/\.svg$/)
      .include.add(path.resolve(__dirname, './src/icons'))
      .end()
    
    config.module
      .rule('vue')
      .use('vue-loader')
      .tap(options => {
        return options
      })

    const scssTypes = ['vue-modules', 'vue', 'normal-modules', 'normal']
    scssTypes.forEach(type => {
      addStyleResource(config.module.rule('scss').oneOf(type))
    })
    
    config.when(process.env.NODE_ENV === 'development', config => {
      config.devtool('cheap-source-map')
    })
    
    config.when(process.env.NODE_ENV !== 'development', config => {
      config.optimization.splitChunks({
        chunks: 'all',
        cacheGroups: {
          libs: {
            name: 'chunk-libs',
            test: /[\\/]node_modules[\\/]/,
            priority: 10,
            chunks: 'initial'
          },
          elementUI: {
            name: 'chunk-elementUI',
            priority: 20,
            test: /[\\/]node_modules[\\/]_?element-ui(.*)/
          },
          commons: {
            name: 'chunk-commons',
            test: path.resolve(__dirname, 'src/components'),
            minChunks: 3,
            priority: 5,
            reuseExistingChunk: true
          }
        }
      })
      
      config.optimization.runtimeChunk('single')
    })
  }
}