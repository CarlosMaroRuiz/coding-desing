import path from 'node:path'

export const resolve = {
  alias: {
    '@': path.resolve(__dirname, '../src'),
    '@assets': path.resolve(__dirname, '../src/assets'),
    '@common': path.resolve(__dirname, '../src/common'),
    '@core': path.resolve(__dirname, '../src/core'),
    '@features': path.resolve(__dirname, '../src/features')
  }
}