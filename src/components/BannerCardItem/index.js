// Write your code here.
import './index.css'

const BannerCard = props => {
  const {bannerCardsDetails} = props
  const {id, headerText, description, className} = bannerCardsDetails
  return (
    <li key={id} className={className}>
      <h1>{headerText}</h1>
      <p>{description}</p>
      <button className="button" type="button">
        Show More
      </button>
    </li>
  )
}

export default BannerCard
