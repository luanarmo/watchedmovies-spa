import { describe, it, expect, afterEach, vi } from 'vitest'
import { formatDate, toLocalISODate } from '../utils/formatDate.js'

describe('formatDate', () => {
    it('returns null when there is no date', () => {
        expect(formatDate(null)).toBeNull()
        expect(formatDate(undefined)).toBeNull()
    })

    it('keeps the day of the API date whatever the timezone is', () => {
        const formatted = formatDate('2026-03-05')
        expect(formatted).toContain('5')
        expect(formatted).toContain('2026')
    })
})

describe('toLocalISODate', () => {
    afterEach(() => {
        vi.useRealTimers()
    })

    it('runs the tests in Mexico City time', () => {
        expect(new Date('2026-11-29T05:00:00Z').getTimezoneOffset()).toBe(360)
    })

    it('returns the local day at night, when UTC is already on the next day', () => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date('2026-11-29T05:00:00Z')) // 23:00 on Nov 28 in Mexico City
        expect(toLocalISODate()).toBe('2026-11-28')
    })

    it('pads single-digit months and days', () => {
        expect(toLocalISODate(new Date(2026, 2, 5))).toBe('2026-03-05')
    })
})
