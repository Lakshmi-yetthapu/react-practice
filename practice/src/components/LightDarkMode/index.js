import {Component} from 'react'
import './styles.css'

class LightDarkMode extends Component{
    state = {isDark: false}
    onThemeChange = () => {
        this.setState((prevState) => ({isDark: !prevState.isDark}))
    }
    render() {
        const {isDark} = this.state
        return(
            <div className={isDark? 'dark-container' : 'light-container'}>
                <h1 className={isDark? 'dark-heading' : 'light-heading'}>Click To Change The Mode</h1>
                <button onClick={this.onThemeChange} className={isDark? 'dark-button' : 'light-button'}>{isDark ? 'LightMode' : 'DarkMode'}</button>
            </div>
        )
    }
}

export default LightDarkMode