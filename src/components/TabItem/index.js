// Write your code here
import './index.css'

const TabItem = ({category, isActive, updateCategory}) => {
  const onClickTab = () => {
    updateCategory(category)
  }

  return (
    <li>
      <button
        type="button"
        className={`tab-button ${isActive ? 'active' : ''}`}
        onClick={onClickTab}
      >
        {category.toLowerCase().replace(/\b\w/g, char => char.toUpperCase())}
      </button>
    </li>
  )
}

export default TabItem
