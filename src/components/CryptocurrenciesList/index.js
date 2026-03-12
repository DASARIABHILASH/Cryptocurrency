// Write your JS code here
import {Component} from 'react'
import CryptocurrencyItem from '../CryptocurrencyItem'
import Loader from 'react-loader-spinner'
import './index.css'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

class CryptocurrenciesList extends Component {
  state = {List: [], ischecking: true}
  componentWillMount() {
    this.getData()
  }
  getData = async () => {
    const response = await fetch(
      'https://apis.ccbp.in/crypto-currency-converter',
    )
    const data = await response.json()
    const newData = data.map(each => ({
      currencyName: each.currency_name,
      usdValue: each.usd_value,
      euroValue: each.euro_value,
      id: each.id,
      currencyLogo: each.currency_logo,
    }))
    this.setState({List: newData, ischecking: false})
  }
  render() {
    const {List, ischecking} = this.state
    return (
      <div className="div2">
        <h1 className="h1"> Cryptocurrency Tracker</h1>
        <img
          src="https://assets.ccbp.in/frontend/react-js/cryptocurrency-bg.png"
          className="logo1"
          alt="cryptocurrency"
        />
        {ischecking ? (
          <div className="d" data-testid="loader">
            <Loader type="Rings" color="#ffffff" height={80} width={80} />
          </div>
        ) : (
          <ul className="div6">
            <div className="div7">
              <p className="h9">Coin Type</p>
              <div className="div8">
                <p className="h5">USD</p>
                <p className="h5">EURO</p>
              </div>
            </div>

            {List.map(each => (
              <CryptocurrencyItem key={each.id} data={each} />
            ))}
          </ul>
        )}
      </div>
    )
  }
}
export default CryptocurrenciesList
