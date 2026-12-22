import { h, onMounted, defineComponent } from 'vue'
import { useData } from 'vitepress'
import { VPButton } from 'vitepress/theme'
import markup from './markup.js'
import client from './client.js'

export default function install(app, options) {
  const config = markup.settings(options, '.vitepress/theme/index')
  if (config.loadOnEveryPage)
    app.mixin({
      mounted() {
        if (this === this.$root) client.load(config.src)
      },
    })
  for (const kind of ['BuyButton', 'Checkout', 'DeadlineTimer']) {
    app.component(
      kind,
      defineComponent({
        name: kind,
        inheritAttrs: false,
        setup(_, { attrs }) {
          const { page } = useData()
          onMounted(() => client.load(config.src))
          return () => {
            const file = page.value.relativePath
            let result
            try {
              result = markup.element(kind, attrs, config, file)
            } catch (error) {
              if (import.meta.env.SSR) process.exitCode = 1
              throw error
            }
            const [tag, attributes, label, align] = result
            const key = file + attrs.slug
            if (!align) return h(tag, { ...attributes, key })
            const button = { ...attributes, key, class: attrs.className }
            delete button.className
            return h(
              'div',
              { style: { textAlign: align, marginBottom: '1.25rem' } },
              [
                attrs.className
                  ? h(tag, button, label)
                  : h(VPButton, { ...button, text: label }),
              ],
            )
          }
        },
      }),
    )
  }
}
