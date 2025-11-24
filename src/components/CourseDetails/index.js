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

class CourseDetails extends Component {
  state = {
    details: null,
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.fetchDetails()
  }

  fetchDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})

    const {match} = this.props
    const {id} = match.params

    const response = await fetch(`https://apis.ccbp.in/te/courses/${id}`)

    if (response.ok) {
      const data = await response.json()

      const updatedData = {
        imageUrl: data.course_details.image_url,
        name: data.course_details.name,
        description: data.course_details.description,
      }

      this.setState({
        details: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  renderSuccess = () => {
    const {details} = this.state

    return (
      <div className="details-card">
        <div className="details-img-area">
          <img
            src={details.imageUrl}
            alt={details.name}
            className="details-img"
          />
        </div>

        <div className="details-text-area">
          <h1 className="details-title">{details.name}</h1>
          <p className="details-description">{details.description}</p>
        </div>
      </div>
    )
  }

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
      <button type="button" className="retry-btn" onClick={this.fetchDetails}>
        Retry
      </button>
    </div>
  )

  renderSwitchCase = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.success:
        return this.renderSuccess()
      case apiStatusConstants.inProgress:
        return (
          <div className="loader" data-testid="loader">
            <Loader type="ThreeDots" height={50} width={50} color="#475569" />
          </div>
        )
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return <h1 className="error-msg">Something went wrong</h1>
    }
  }

  render() {
    return (
      <>
        <Header />
        {this.renderSwitchCase()}
      </>
    )
  }
}

export default CourseDetails
