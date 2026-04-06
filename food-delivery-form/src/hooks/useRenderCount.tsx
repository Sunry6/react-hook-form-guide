const getRenderCount = () => {
  let count = 0
  return () => {
    count++
    return <div>render count: {count / 2}</div>
  }
}

const RenderCount = getRenderCount()

export default RenderCount
