export const currencyOption = (that, response) => {
  that.currencyOptions = response.data.filter(val => val.code == "USD" || val.code == "HKD");
  const findUSD = that.currencyOptions.filter(val => val.code == "USD")[0];
  const currencyCode = findUSD ? findUSD.code : that.currencyOptions[0].code
  that.listQuery.currency_code = currencyCode
  that.fetchData({})
  return { currencyCode }

}
