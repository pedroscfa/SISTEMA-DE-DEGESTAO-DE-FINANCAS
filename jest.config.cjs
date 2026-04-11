module.exports = {
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.vue$': '@vue/vue3-jest',
    '^.+\\.js$': 'babel-jest'
  },
  moduleFileExtensions: ['js', 'json', 'vue'],
  testMatch: ['**/*.test.js'],
  transformIgnorePatterns: ['/node_modules/'],
  globals: {
    'vue-jest': {
      experimentalCompatMode: 0
    }
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js']
};
