// frontend/src/utils/formatters.js
export const formatCPFValue = (value) => {
  value = value.replace(/\D/g, '')
  if (value.length <= 11) {
    value = value.replace(/(\d{3})(\d)/, '$1.$2')
    value = value.replace(/(\d{3})(\d)/, '$1.$2')
    value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2')
  } else {
    value = value.replace(/(\d{2})(\d)/, '$1.$2')
    value = value.replace(/(\d{3})(\d)/, '$1.$2')
    value = value.replace(/(\d{3})(\d)/, '$1/$2')
    value = value.replace(/(\d{4})(\d{1,2})$/, '$1-$2')
  }
  return value
}

export const formatPhoneValue = (value) => {
  value = value.replace(/\D/g, '')
  value = value.replace(/(\d{2})(\d)/, '($1) $2')
  value = value.replace(/(\d{5})(\d{4})$/, '$1-$2')
  return value
}

export const formatCEPValue = (value) => {
  value = value.replace(/\D/g, '')
  value = value.replace(/(\d{5})(\d{3})$/, '$1-$2')
  return value
}

export const validateCPF = (cpf) => {
  cpf = cpf.replace(/\D/g, '')
  if (cpf.length !== 11) return false
  if (/^(\d)\1+$/.test(cpf)) return false // all same digits
  let sum = 0
  for (let i = 0; i < 9; i++) sum += parseInt(cpf[i]) * (10 - i)
  let check = (sum * 10) % 11
  if (check === 10) check = 0
  if (check !== parseInt(cpf[9])) return false
  sum = 0
  for (let i = 0; i < 10; i++) sum += parseInt(cpf[i]) * (11 - i)
  check = (sum * 10) % 11
  if (check === 10) check = 0
  return check === parseInt(cpf[10])
}

export const validateCNPJ = (cnpj) => {
  cnpj = cnpj.replace(/\D/g, '')
  if (cnpj.length !== 14) return false
  if (/^(\d)\1+$/.test(cnpj)) return false
  let sum = 0
  let weights = [5,4,3,2,9,8,7,6,5,4,3,2]
  for (let i = 0; i < 12; i++) sum += parseInt(cnpj[i]) * weights[i]
  let check = sum % 11
  check = check < 2 ? 0 : 11 - check
  if (check !== parseInt(cnpj[12])) return false
  sum = 0
  weights = [6,5,4,3,2,9,8,7,6,5,4,3,2]
  for (let i = 0; i < 13; i++) sum += parseInt(cnpj[i]) * weights[i]
  check = sum % 11
  check = check < 2 ? 0 : 11 - check
  return check === parseInt(cnpj[13])
}

const ufToId = {
  'AC': 1, 'AL': 2, 'AP': 3, 'AM': 4, 'BA': 5, 'CE': 6, 'DF': 7, 'ES': 8, 'GO': 9, 'MA': 10,
  'MT': 11, 'MS': 12, 'MG': 13, 'PA': 14, 'PB': 15, 'PR': 16, 'PE': 17, 'PI': 18, 'RJ': 19,
  'RN': 20, 'RS': 21, 'RO': 22, 'RR': 23, 'SC': 24, 'SP': 25, 'SE': 26, 'TO': 27
}

export const getEstadoIdFromUF = (uf) => ufToId[uf] || ''