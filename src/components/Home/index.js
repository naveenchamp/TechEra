import {Component} from 'react'
import Loader from 'react-loader-spinner'
import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Home extends Component {
  state = {
    techList: [],
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getTechDetails()
  }

  getTechDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    try {
      const response = await fetch('https://apis.ccbp.in/te/courses')
      if (response.ok) {
        const data = await response.json()

        const updatedList = data.courses.map(each => ({
          id: each.id,
          name: each.name,
          logo: each.logo_url,
        }))

        this.setState({
          techList: updatedList,
          apiStatus: apiStatusConstants.success,
        })
      } else {
        this.setState({apiStatus: apiStatusConstants.failure})
      }
    } catch {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderSuccessView = () => {
    const {techList} = this.state

    return (
      <ul className="course-list">
        {techList.map(each => (
          <li key={each.id} className="course-card">
            <Link to={`/courses/${each.id}`} className="course-link">
              <img src={each.logo} alt={each.name} className="course-logo" />
              <p>{each.name}</p>
            </Link>
          </li>
        ))}
      </ul>
    )
  }

  renderLoadingView = () => (
    <div className="loader" data-testid="loader">
      <Loader type="ThreeDots" height={50} width={50} color="#475569" />
    </div>
  )

  renderFailureView = () => (
    <div className="error-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/tech-era/failure-img.png"
        alt="failure view"
        className="error-img"
      />
      <h1 className="error-title">Oops! Something Went Wrong</h1>
      <p className="error-msg">
        We cannot seem to find the page you are looking for
      </p>
      <button type="button" className="retry-btn" onClick={this.getTechDetails}>
        Retry
      </button>
    </div>
  )

  renderSwitchCase = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSuccessView()
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />
        <h1 className="heading">Courses</h1>
        {this.renderSwitchCase()}
      </>
    )
  }
}

export default Home
