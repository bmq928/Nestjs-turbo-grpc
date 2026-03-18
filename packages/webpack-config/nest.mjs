import swcDefaultConfig from '@nestjs/cli/lib/compiler/defaults/swc-defaults'
import path from 'node:path'
import nodeExternals from 'webpack-node-externals'

const ALIAS = {
  '@repo/catalog-core': path.resolve(
    __dirname,
    '../../packages/catalog-core/src'
  ),
}

export default function (options, webpack) {
  const isOrmBuild = process.env.ORM_BUILD === 'true'
  const patch = isOrmBuild ? ormPatch : {}
  const appConfig = {
    ...options,
    externals: [nodeExternals({ allowlist: [/^@repo\//] })],
    resolve: { ...options.resolve, alias: ALIAS },
    module: {
      rules: [
        {
          test: /\.ts$/,
          use: {
            loader: 'swc-loader',
            options: swcDefaultConfig,
          },
          exclude: /node_modules/,
          include: [
            path.resolve(process.cwd(), 'src'),
            ...Object.values(ALIAS),
          ],
        },
        // use ts-loader instead of swc-loader because not working with swagger plugin
        // https://docs.nestjs.com/recipes/swc#monorepo-and-cli-plugins
        // {
        //   test: /\.ts$/,
        //   use: {
        //     loader: 'ts-loader',
        //     options: {
        //       configFile: 'tsconfig.build.json',
        //       getCustomTransformers: (program) => ({
        //         before: [require('@nestjs/swagger/plugin').before({}, program)],
        //       }),
        //     },
        //   },
        //   exclude: /node_modules/,
        //   include: [
        //     path.resolve(process.cwd(), 'src'),
        //     ...Object.values(alias),
        //   ],
        // },
      ],
    },
  }
  const ormPatch = {
    entry: './src/ormconfig.ts',
    output: {
      ...options.output,
      filename: 'ormconfig.js',
      library: {
        type: 'commonjs-module',
        export: 'default',
      },
    },
  }

  return { ...appConfig, ...patch }
}
