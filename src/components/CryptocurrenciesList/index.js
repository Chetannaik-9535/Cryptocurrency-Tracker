// Write your JS code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import './index.css'

import CryptocurrencyItem from '../CryptocurrencyItem'

class CryptocurrenciesList extends Component {
  state = {cryptocurrencyData: [], isLoading: true}

  componentDidMount() {
    this.getCryptocurrencyData()
  }

  getCryptocurrencyData = async () => {
    const response = await fetch(
      'https://apis.ccbp.in/crypto-currency-converter',
    )
    const statusCode = await response.statusCode
    console.log(statusCode)
    const data = await response.json()

    const formattedData = data.map(eachItem => ({
      id: eachItem.id,
      currencyName: eachItem.currency_name,
      usdValue: eachItem.usd_value,
      euroValue: eachItem.euro_value,
      currencyLogo: eachItem.currency_logo,
    }))

    this.setState({cryptocurrencyData: formattedData, isLoading: false})
  }

  render() {
    const {cryptocurrencyData, isLoading} = this.state

    return (
      <div className="Crypto-List-container">
        <h1 className="heading">Cryptocurrency Tracker</h1>
        <img
          src="https://assets.ccbp.in/frontend/react-js/cryptocurrency-bg.png"
          alt="cryptocurrency"
          className="front-image"
        />
        {isLoading ? (
          <div data-testid="loader">
            <Loader type="Rings" color="#ffffff" height={80} width={80} />
          </div>
        ) : (
          <div className="coin-type-container">
            <nav className="coin-type-navbar">
              <div className="title-container">
                <p className="title">Coin Type</p>
              </div>
              <div className="title-container-two">
                <p className="title">USD</p>
                <p className="title">EURO</p>
              </div>
            </nav>
            <ul className ="unorderd-list">
            {cryptocurrencyData.map(eachCryptoCurrency => (
              <CryptocurrencyItem
                key={eachCryptoCurrency.id}
                cryptocurrencyDetails={eachCryptoCurrency}
              />
            ))}
            </ul>
          </div>
        )}
      </div>
    )
  }
}

export default CryptocurrenciesList
