const cardStyle = {
  border: '1px solid #888',
  borderRadius: '6px',
  padding: '12px 16px',
  margin: '12px 0',
}

function Card({ children }) {
  return <div style={cardStyle}>{children}</div>
}

export default Card