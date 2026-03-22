//write code here

import './index.css'

const CryptocurrencyItem = props => {
  const {cryptocurrencyDetails} = props
  const {id, currencyName, usdValue, euroValue, currencyLogo} =
    cryptocurrencyDetails
  return (
    <li className="CryptocurrencyItem-container">
      <div className="item-container-one">
        <img src={currencyLogo} alt={currencyName} className="coin-logo" />
        <p className="coin-type-name">{currencyName}</p>
      </div>
      <div className="item-container-two">
        <p className="coin-type-name">{usdValue}</p>
        <p className="coin-type-name">{euroValue}</p>
      </div>
    </li>
  )
}

export default CryptocurrencyItem
