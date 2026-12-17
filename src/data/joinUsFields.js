export const states = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
  'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Federal Capital Territory',
  'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara',
  'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers',
  'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
]

const field = (name, label, type = 'text', required = false, options) =>
  ({ name, label, type, required, options, limit: type === 'textarea' ? 1600 : type === 'url' ? 500 : 140 })
const select = (name, label, options) => field(name, label, 'select', true, [...options, 'Other'])
const fullName = field('fullName', 'Full name', 'text', true)
const email = field('email', 'Email address', 'email', true)
const phone = field('phone', 'Phone number', 'tel', true)
const country = field('country', 'Country')
const region = field('state', 'State or region')
const location = [field('state', 'State', 'select', true, states), field('city', 'City', 'text', true)]
const registration = field('registration', 'Business registration number')
const categories = field('interestedCategories', 'Interested product categories', 'checkbox', true)
const consent = field('consent', 'I consent to Royal African Pharma Limited using my details to review and respond to this enquiry.', 'consent', true)

export const forms = {
  partnership: [
    fullName, field('jobTitle', 'Job title'), field('companyName', 'Company or organisation name', 'text', true),
    { ...email, label: 'Business email' }, phone, country, region, field('city', 'City'),
    field('website', 'Company website', 'url'),
    select('organisationType', 'Organisation type', ['Pharmaceutical Manufacturer', 'Healthcare Institution', 'Medical Equipment Company', 'Supplier or Importer', 'Distributor', 'Business Organisation']),
    select('partnershipType', 'Partnership type', ['Product Sourcing', 'Commercial Collaboration', 'Institutional Supply', 'Market Development', 'Strategic Partnership']),
    { ...categories, required: false }, field('message', 'Partnership proposal', 'textarea', true), consent,
  ],
  dealership: [
    fullName, field('companyName', 'Company name', 'text', true), email, phone, ...location,
    field('address', 'Business address'),
    select('businessType', 'Business type', ['Pharmaceutical Distributor', 'Wholesaler', 'Medical Equipment Distributor', 'Healthcare Supplier']),
    registration, field('years', 'Years in business', 'number'), field('regions', 'Existing distribution regions'),
    field('volume', 'Estimated purchasing requirements'), categories,
    field('storage', 'Warehouse or storage availability', 'radio', false, ['Yes', 'No', 'Currently Planning']),
    field('message', 'Additional business information', 'textarea'), consent,
  ],
  retail: [
    fullName, field('companyName', 'Store or business name', 'text', true), email, phone,
    select('storeType', 'Store type', ['Retail Pharmacy', 'Health and Wellness Store', 'Medical Supply Store', 'Healthcare Retailer']),
    ...location, field('address', 'Store address'), field('outlets', 'Number of outlets', 'number'),
    registration, categories, field('volume', 'Estimated order requirements'),
    field('message', 'Additional information', 'textarea'), consent,
  ],
  affiliate: [
    fullName, email, phone, country, region,
    select('applicantType', 'Applicant type', ['Content Creator', 'Digital Publisher', 'Business Referral Partner', 'Marketing Organisation']),
    field('companyName', 'Company or brand name'), field('website', 'Website URL', 'url'),
    select('channel', 'Primary promotional channel', ['Website or Blog', 'Social Media', 'Business Network', 'Email Newsletter']),
    field('profile', 'Social media profile URL', 'url'), field('audience', 'Estimated audience size', 'number'),
    field('audienceLocation', 'Audience location'), { ...categories, label: 'Interested product or service categories', required: false },
    field('message', 'Proposed promotional approach', 'textarea', true), consent,
  ],
}

export function validate(field, value) {
  const text = typeof value === 'string' ? value.trim() : value
  if (!text || text.length === 0) {
    if (!field.required) return ''
    if (field.type === 'consent') return 'Please confirm your consent.'
    if (field.type === 'checkbox') return 'Choose at least one category.'
    return 'This field is required.'
  }
  if (field.type === 'email' && !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(text)) return 'Enter a valid email address.'
  if (field.type === 'tel') {
    const digits = text.replace(/[\s()-]/g, '')
    const valid = digits.startsWith('+234')
      ? /^\+234[789]\d{9}$/.test(digits)
      : /^(?:0[789]\d{9}|\+[1-9]\d{7,14})$/.test(digits)
    if (!valid) return 'Use a Nigerian mobile number or include the international calling code.'
  }
  if (field.type === 'url' && !/^https?:\/\/[^\s/]+\.[^\s/]+(?:\/\S*)?$/i.test(text)) return 'Enter the full website address, including https://.'
  if (field.type === 'number' && (!/^\d{1,10}$/.test(text) || (field.name === 'outlets' && Number(text) < 1))) return 'Enter a valid whole number.'
  return ''
}
