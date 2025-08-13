import React from "react";
import "./Sidebar.css";

// SVG Icons
const ChevronDown = () => (
  <svg
    className="icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

const ChevronRight = () => (
  <svg
    className="icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="M9 6l6 6-6 6" />
  </svg>
);

const SearchIcon = () => (
  <svg
    className="search-icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35" />
  </svg>
);

const MoreIcon = () => (
  <svg
    className="icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <circle cx="12" cy="12" r="1" />
    <circle cx="12" cy="5" r="1" />
    <circle cx="12" cy="19" r="1" />
  </svg>
);

const Sidebar = ({ expandedItems, toggleExpand }) => {
  const [isAnaplanChecked, setIsAnaplanChecked] = React.useState(true);

  const handleAnaplanChange = (e) => {
    setIsAnaplanChecked(e.target.checked);
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1>BRD Solution Assist</h1>
        <MoreIcon className="icon-button" />
      </div>

      <div className="search-container">
        <SearchIcon />
        <input type="text" placeholder="Search" className="search-input" />
      </div>
      <div className="sidebar-tree">
        <div className="tree-item">
          <div className="tree-children">
            <div className="tree-leaf selected animate-hover" style={{ 
              padding: '8px',
              margin: '4px 0',
              borderRadius: '4px',
              backgroundColor: '#0078d4', // Primary button color
              color: 'white',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              transition: 'background-color 0.2s ease',
              '&:hover': {
                backgroundColor: '#106ebe', // Darker shade for hover
              }
            }}>
              <input 
                type="checkbox" 
                checked={isAnaplanChecked}
                onChange={handleAnaplanChange}
                style={{
                  marginRight: '8px',
                  cursor: 'pointer'
                }}
              />
              <span>Anaplan</span>
            </div>
            {['o9 Solutions', 'Pigment', 'Hyperion'].map((item) => (
              <div key={item} className="tree-leaf animate-hover" style={{
                padding: '8px',
                margin: '4px 0',
                borderRadius: '4px',
                backgroundColor: '#f5f5f5',
                cursor: isAnaplanChecked ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                transition: 'background-color 0.2s ease',
                opacity: isAnaplanChecked ? 0.5 : 1
              }}>
                <input 
                  type="checkbox" 
                  disabled={isAnaplanChecked}
                  style={{
                    marginRight: '8px',
                    cursor: isAnaplanChecked ? 'not-allowed' : 'pointer'
                  }} 
                />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
