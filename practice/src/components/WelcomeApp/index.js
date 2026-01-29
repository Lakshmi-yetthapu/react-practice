import {Component} from 'react'
import './styles.css'

class WelcomeApp extends Component {
    state = {isSubscribed: false}
    onButtonClick = () => {
        this.setState((prevState) => ({isSubscribed: !prevState.isSubscribed}))
    }
    render() {
        const {isSubscribed} = this.state
        return (
            <div className='main-container'>
                <h1 className='heading'>Welcome</h1>
                <p className='para'>Thank You! Happy Learning</p>
                <button onClick={this.onButtonClick} className='button'>{isSubscribed ? "subscribed" : "Subscribe"}</button>
            </div>
        )
    }
}

export default WelcomeApp