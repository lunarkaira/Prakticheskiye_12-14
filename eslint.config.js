import eslint from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'

export default [
  eslint.configs.recommended,
  ...pluginVue.configs['flat/recommended'],
  {
    ignores: ['dist/**', 'node_modules/**']
  },
  {
    files: ['**/*.vue', '**/*.js'],
    languageOptions: {
      globals: {
        console: 'readonly',
        document: 'readonly',
        window: 'readonly',
        performance: 'readonly'
      }
    },
    rules: {
      'no-unused-vars': 'warn',
      'vue/multi-word-component-names': 'off'
    }
  }
]