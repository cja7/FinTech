// Amounts share a currency and time period. Percentages are in percentage points.
function amount(value) {
  if (!Number.isFinite(value) || value < 0) throw new RangeError('Expected a nonnegative amount')
  return value
}

function positive(value) {
  if (!amount(value)) throw new RangeError('The denominator must be positive')
  return value
}

function count(value) {
  if (!Number.isSafeInteger(value)) throw new RangeError('Use a whole number of units')
  return positive(value)
}

// Round up to the next cent when necessary to cover the whole cost.
export function breakEven(totalCost, unitsSold) {
  const cents = Math.round(amount(totalCost) * 100)
  if (!Number.isSafeInteger(cents) || cents / 100 !== totalCost)
    throw new RangeError('Enter a total cost in dollars and cents')
  return Math.ceil(cents / count(unitsSold)) / 100
}

export function margin(revenue, expenses) {
  return 100 * (positive(revenue) - amount(expenses)) / revenue
}

export function unitPrice(total, units) {
  return amount(total) / count(units)
}

export function change(before, after) {
  return 100 * (amount(after) - positive(before)) / before
}

export function contribution(price, unitCost, packaging) {
  return amount(price) - amount(unitCost) - amount(packaging)
}

export function runway(cash, monthlyIn, monthlyOut) {
  const burn = amount(monthlyOut) - amount(monthlyIn)
  amount(cash)
  return burn <= 0 ? Infinity : cash / burn
}

export function weightedPrice(unitsA, priceA, unitsB, priceB) {
  const sales = count(unitsA) * amount(priceA) + count(unitsB) * amount(priceB)
  return sales / (unitsA + unitsB)
}
