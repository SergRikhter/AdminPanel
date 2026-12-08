// @ts-ignore Storybook provides this module at runtime.
import { type Preview, setup } from '@storybook/vue3'
import { createVuestic } from 'vuestic-ui'
import vuesticGlobalConfig from '../src/services/vuestic-ui/global-config'
// @ts-ignore Storybook loads this stylesheet for its side effects.
import './storybook-main.scss'
// @ts-ignore Storybook loads this stylesheet for its side effects.
import '../src/scss/main.scss'

import { createPinia } from 'pinia'
import { VuesticPlugin } from 'vuestic-ui/dist/types/services/vue-plugin/types/index.js'

const pinia = createPinia()

setup((app: { use: (arg0: VuesticPlugin) => void }) => {
  app.use(createVuestic({ config: vuesticGlobalConfig }))
  app.use(pinia)
})

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
}

export default preview
