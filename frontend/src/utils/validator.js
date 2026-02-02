// frontend/src/utils/validator.js

/**
 * Validações simples e reutilizáveis.
 * Retorna uma string com erro ou null (sem erro).
 */

export const rules = {
  required(label = 'Campo') {
    return (value) => {
      const v = value ?? ''
      if (String(v).trim().length === 0) return `${label} é obrigatório.`
      return null
    }
  },

  min(len, label = 'Campo') {
    return (value) => {
      const v = String(value ?? '').trim()
      if (v.length < len) return `${label} deve ter pelo menos ${len} caracteres.`
      return null
    }
  },

  max(len, label = 'Campo') {
    return (value) => {
      const v = String(value ?? '').trim()
      if (v.length > len) return `${label} deve ter no máximo ${len} caracteres.`
      return null
    }
  },

  email(label = 'E-mail') {
    return (value) => {
      const v = String(value ?? '').trim()
      if (!v) return null // deixa o required cuidar disso, se quiser obrigar
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i
      if (!re.test(v)) return `${label} inválido.`
      return null
    }
  },

  sameAs(otherValueGetter, label = 'Campo') {
    return (value) => {
      const v = String(value ?? '')
      const other = String(otherValueGetter?.() ?? '')
      if (v !== other) return `${label} não confere.`
      return null
    }
  }
}

/**
 * Executa um array de regras e devolve o primeiro erro (ou null).
 */
export function validate(value, validators = []) {
  for (const fn of validators) {
    const err = fn?.(value)
    if (err) return err
  }
  return null
}

/**
 * Valida um objeto de dados com um "schema" de regras.
 * Exemplo:
 * validateAll({ email }, { email: [rules.required('E-mail'), rules.email()] })
 * => { valid: false, errors: { email: '...' } }
 */
export function validateAll(data = {}, schema = {}) {
  const errors = {}

  for (const field of Object.keys(schema)) {
    const err = validate(data[field], schema[field])
    if (err) errors[field] = err
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  }
}
