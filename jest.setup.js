// jest.setup.js
import { jest } from '@jest/globals'

// Mock import.meta
Object.defineProperty(global, 'import', {
  value: {
    meta: {
      env: {
        BASE_URL: '/'
      }
    }
  }
})