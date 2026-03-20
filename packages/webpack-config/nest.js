const CopyPlugin = require('copy-webpack-plugin')
const { swcOptions } =
  require('@nestjs/cli/lib/compiler/defaults/swc-defaults').swcDefaultsFactory()

module.exports = function (options) {
  return {
    ...options,
    module: {
      rules: [
        {
          test: /\.ts$/,
          exclude: /node_modules/,
          use: {
            loader: 'swc-loader',
            options: swcOptions,
          },
        },
      ],
    },
    externals: [
      ...options.externals,
      'kafkajs',
      'mqtt',
      'nats',
      'ioredis',
      'amqplib',
      'amqp-connection-manager',
    ],
    plugins: [
      ...options.plugins,
      new CopyPlugin({
        patterns: [
          {
            context: '../../packages',
            from: '**/*.proto',
            to: 'proto/[path][name][ext]',
          },
        ],
      }),
    ],
  }
}
