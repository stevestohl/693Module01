let steve = 'Steven Gerring';
let anita = 'Anita Break';
let gladys = 'Gladys Overwith';
let steven = 'Steven Stevenson';
let robin = 'Robin Banks';
let aaron = 'Aaron D Tyres';
let otherSteven = 'Steven Stevenson';
let patioFurnitur = 'Patio Furniture';
let anotherEmployee = 'New Here';
const element = /*#__PURE__*/React.createElement("ul", {
  style: {
    'color': 'blue',
    'fontSize': '25px'
  }
}, /*#__PURE__*/React.createElement("li", null, steve), /*#__PURE__*/React.createElement("li", null, anita), /*#__PURE__*/React.createElement("li", null, gladys), /*#__PURE__*/React.createElement("li", null, steven.toUpperCase()), /*#__PURE__*/React.createElement("li", null, robin), /*#__PURE__*/React.createElement("li", null, aaron), /*#__PURE__*/React.createElement("li", null, otherSteven), /*#__PURE__*/React.createElement("li", null, anotherEmployee));
ReactDOM.render(element, document.getElementById('content'));