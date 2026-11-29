import PortfolioController from './PortfolioController'
import AIController from './AIController'
import Settings from './Settings'

const Controllers = {
    PortfolioController: Object.assign(PortfolioController, PortfolioController),
    AIController: Object.assign(AIController, AIController),
    Settings: Object.assign(Settings, Settings),
}

export default Controllers