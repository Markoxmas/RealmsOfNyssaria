import { describe, expect, it } from 'vitest'
import { getMerchantPortraitUrl } from '@/lib/shops/getMerchantPortraitUrl'

describe('getMerchantPortraitUrl', () => {
  it('appends .png when the image id has no extension', () => {
    expect(getMerchantPortraitUrl('monkey-merchant-512')).toBe(
      '/assets/merchants/monkey-merchant-512.png',
    )
  })
})