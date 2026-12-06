import type { EngineInterface, Register } from 'claude-code'

import { makeColors } from './make-colors.js'

const PLUGIN = 'yad-theme'
const W = 1920
const H = 1080

// Colors from the SpaceMolt theme (MIT), made into a full dark theme by makeColors.
const { theme: colors } = makeColors({
  label: 'Yad',
  only: 'dark',
  roles: { accent: '#00d4ff', danger: '#e63946', success: '#2dd4bf', warning: '#ffd93d', pro: '#ff6b35' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0a0e17',
        'surface-1': '#0d1321',
        'surface-2': '#111a2c',
        'surface-3': '#15203a',
        'text-primary': '#e8f4f8',
        'text-secondary': '#a8c5d6',
        'text-muted': '#8aa6b8',
      },
    },
  },
})

// Fixed seed so the starfield is the same on every redraw.
let seed = 7
const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646

const stars = Array.from({ length: 260 }, (_, i) => {
  const o = (rand() * 0.6 + 0.3).toFixed(2)
  const fill = i % 9 === 0 ? '#00d4ff' : i % 5 === 0 ? '#a8c5d6' : '#e8f4f8'
  const twinkle = i % 7 === 0
    ? `<animate attributeName="opacity" values="${o};0.1;${o}" dur="${(rand() * 4 + 3).toFixed(1)}s" repeatCount="indefinite"/>`
    : ''
  return `<circle cx="${(rand() * W).toFixed(0)}" cy="${(rand() * H).toFixed(0)}" r="${(rand() * 1.3 + 0.3).toFixed(2)}" fill="${fill}" opacity="${o}">${twinkle}</circle>`
}).join('')

const glow = (id: string, cx: string, cy: string, r: string, color: string, alpha: number) =>
  `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"><stop offset="0" stop-color="${color}" stop-opacity="${alpha}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`

const source = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
<defs>${glow('ember', '50%', '100%', '70%', '#ff6b35', 0.16)}${glow('cyan', '20%', '20%', '50%', '#00d4ff', 0.1)}</defs>
<rect width="${W}" height="${H}" fill="#0a0e17"/>
<rect width="${W}" height="${H}" fill="url(#ember)"/>
<rect width="${W}" height="${H}" fill="url(#cyan)"/>
${stars}
</svg>`

const apply = ($: EngineInterface) =>
  $.theme.set({
    backdrop: { scene: 'starfield', glass: { blur: 18, tint: '#0d1321', opacity: 0.72 } },
    colors,
  })

const normalize = (path: string) => path.replaceAll('\\', '/').replace(/\/+$/, '').toLowerCase()

export const register: Register = (on, options) => {
  const folder = normalize(String(options.folder ?? ''))

  on('session.start', async ($, e, next) => {
    const result = await next(e)
    await $.command.register({ name: 'yad-theme', description: 'Apply the Yad theme to this session' })
    const cwd = normalize(await $.session.cwd())
    if (folder === '' || cwd === folder || cwd.startsWith(`${folder}/`)) {
      await apply($)
    }
    return result
  })

  on('command.run', { command: 'yad-theme' }, async $ => {
    const set = await apply($)
    return {
      text: set.isDrawn
        ? 'Yad theme applied.'
        : `Yad theme set, but this window does not draw themes yet: ${set.reason}`,
    }
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.props.plugin !== PLUGIN || e.props.scene !== 'starfield' || (e.surface !== 'desktop' && e.surface !== 'mobile')) {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)
    return <Svg source={source} alt="Yad starfield" isInteractive />
  })
}
