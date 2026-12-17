import { test } from 'node:test'
import assert from 'node:assert/strict'
import { forms, states, validate } from './joinUsFields.js'
import { servicePages } from './servicePages.js'

test('Join Us pages each have a form, required consent and unique field names', () => {
  const paths = servicePages.filter(page => page.path.startsWith('/join-us/'))
  assert.deepEqual(paths.map(page => page.path.split('/').pop()).sort(), Object.keys(forms).sort())
  for (const fields of Object.values(forms)) {
    assert.equal(new Set(fields.map(item => item.name)).size, fields.length)
    const consent = fields.find(item => item.name === 'consent')
    assert.ok(validate(consent, false))
    assert.equal(validate(consent, true), '')
    for (const item of fields.filter(item => item.required)) assert.ok(validate(item, undefined))
  }
})

test('Nigerian and international phone formats', () => {
  const phone = forms.partnership.find(item => item.name === 'phone')
  for (const number of ['0803 123 4567', '+234 803 123 4567', '+44 20 7946 0000']) {
    assert.equal(validate(phone, number), '')
  }
  for (const number of ['123', '+234 0803 123 4567', '+0123456789', 'not a number']) {
    assert.ok(validate(phone, number))
  }
})

test('State options and category requirements cover the distribution and retail forms', () => {
  assert.equal(new Set(states).size, 37)
  assert.ok(states.includes('Federal Capital Territory'))
  for (const kind of ['dealership', 'retail']) {
    const category = forms[kind].find(item => item.name === 'interestedCategories')
    assert.ok(validate(category, []))
    assert.equal(validate(category, ['Pharmaceutical Products', 'Vitamins and Supplements']), '')
  }
})
