// @vitest-environment jsdom
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { EN_BUNDLE, SOURCE_INDEX, ZH_BUNDLE } from '../src/i18n/catalog'
import { I18nProvider, i18nEngine } from '../src/i18n'

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const zhUi = (ZH_BUNDLE.ui ?? {}) as Record<string, string>
const enUi = (EN_BUNDLE.ui ?? {}) as Record<string, string>
const sampleSource = Object.keys(SOURCE_INDEX).find((source) => {
  const key = SOURCE_INDEX[source]
  return zhUi[key] && zhUi[key] !== source
})
const sampleZh = sampleSource ? zhUi[SOURCE_INDEX[sampleSource]] : ''
const sampleEn = sampleSource ? (enUi[SOURCE_INDEX[sampleSource]] ?? sampleSource) : ''

function Demo() {
  return (
    <div>
      <h1>{sampleSource}</h1>
      <input placeholder={sampleSource ?? ''} aria-label={sampleSource ?? ''} />
    </div>
  )
}

describe('runtime i18n layer', () => {
  let container: HTMLDivElement
  let root: Root

  beforeEach(async () => {
    localStorage.removeItem('yyc3.i18n.locale')
    await act(async () => {
      await i18nEngine.setLocale('zh-CN')
    })
    container = document.createElement('div')
    document.body.appendChild(container)
    root = createRoot(container)
    await act(async () => root.render(<I18nProvider><Demo /></I18nProvider>))
  })

  afterEach(async () => {
    await act(async () => root.unmount())
    container.remove()
    document.getElementById('yyc3-i18n-toggle')?.remove()
  })

  it('translates catalog text and attributes to Chinese by default', () => {
    expect(sampleSource).toBeTruthy()
    expect(container.textContent).toContain(sampleZh)
    const input = container.querySelector('input')
    expect(input?.getAttribute('placeholder')).toBe(sampleZh)
    expect(document.documentElement.lang).toBe('zh-CN')
  })

  it('switches to English via toggle and restores source text', async () => {
    const toggle = document.getElementById('yyc3-i18n-toggle')
    expect(toggle).toBeTruthy()
    await act(async () => {
      toggle!.dispatchEvent(new MouseEvent('click', { bubbles: true }))
      await Promise.resolve()
    })
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0))
    })
    expect(container.textContent).toContain(sampleEn)
    expect(document.documentElement.lang).toBe('en')
  })
})
