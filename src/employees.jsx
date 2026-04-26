let steve = 'Steven Gerring'
let anita = 'Anita Break'
let gladys = 'Gladys Overwith'
let steven = 'Steven Stevenson'
let robin = 'Robin Banks'
let aaron = 'Aaron D Tyres'
let otherSteven = 'Steven Stevenson'
let patioFurnitur = 'Patio Furniture'
let anotherEmployee = 'New Here'

const element = (
    <ul style= { {'color' : 'blue', 'fontSize' : '25px' }}>
        <li>{steve}</li>
        <li>{anita}</li>                
        <li>{gladys}</li>
        <li>{steven.toUpperCase()}</li>
        <li>{robin}</li>
        <li>{aaron}</li>
        <li>{otherSteven}</li>
        <li>{anotherEmployee}</li>                 
    </ul>
)
ReactDOM.render(
    element, 
    document.getElementById('content'))
