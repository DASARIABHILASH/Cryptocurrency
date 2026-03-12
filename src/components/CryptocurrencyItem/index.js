// Write your JS code here
import './index.css'
const CryptocurrencyItem = props => {
  const {data} = props
  console.log(data.id)
  return (
    <li className="div3">
      <div className="div4">
        <img
          src={data.currencyLogo}
          className="logo2"
          alt={data.currencyName}
        />
        <p className="h3">{data.currencyName}</p>
      </div>
      <div className="div5">
        <p className="h4">{data.usdValue}</p>
        <p className="h4">{data.euroValue}</p>
      </div>
    </li>
  )
}
export default CryptocurrencyItem
