// very first react component
// const Car = (props) => {
//   return React.createElement('div', null, [
//     React.createElement('h1', null, props.name),
//     React.createElement('p', null, props.description),
//   ])
// }

const Car = (props) => {
  // javascript expresstion
  // anything on the righthand side of the equal sign is  a javascript expression
  return (
    <div className="pizza">
      <h1>{props.name}</h1>
      <p>{props.description}</p>
      <img src={props.image} alt={props.name} />
    </div>
  )
}

export default Car
