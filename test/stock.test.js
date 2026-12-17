import { describe, it, expect } from 'vitest'
import { verifierStock } from '../src/stock.js'

const stock = { 'TSHIRT-01': 5, 'MUG-02': 0 }

describe('verifierStock', () => {
  it('accepte une quantité disponible', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 2)).toBe(true)
  })
  it('refuse une quantité supérieure au stock', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 6)).toBe(false)
  })
  it('accepte exactement le stock disponible', () => {
    expect(verifierStock(stock, 'TSHIRT-01', 5)).toBe(true)
  })
  it('signale un produit inconnu', () => {
    expect(() => verifierStock(stock, 'INCONNU', 1)).toThrow('Produit inconnu')
  })
  it.each([0, -1, 1.5])('refuse la quantité invalide %s', (quantite) => {
    expect(() => verifierStock(stock, 'TSHIRT-01', quantite)).toThrow('Quantité invalide')
  })
})
