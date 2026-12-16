import * as calc from './finance.js'

const [name, ...inputs] = process.argv.slice(2)
const fn = calc[name]
try {
  if (typeof fn !== 'function' || inputs.length !== fn.length || inputs.some(x => !x.trim()))
    throw new Error('Choose a formula and provide its inputs. See README.md for examples.')
  const result = fn(...inputs.map(Number))
  if (name === 'runway' && result === Infinity) console.log('No net cash burn')
  else if (!Number.isFinite(result)) throw new RangeError('Result out of range')
  else if (name === 'runway') console.log(result.toFixed(2) + ' months')
  else if (['margin', 'change'].includes(name)) console.log(result.toFixed(2) + '%')
  else console.log(new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(result))
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
