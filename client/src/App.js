// // import logo from './logo.svg';
// // import './App.css';

// // function App() {
// //   return (
// //     <div className="App">
// //       <header className="App-header">
// //         <img src={logo} className="App-logo" alt="logo" />
// //         <p>
// //           Edit <code>src/App.js</code> and save to reload.
// //         </p>
// //         <a
// //           className="App-link"
// //           href="https://reactjs.org"
// //           target="_blank"
// //           rel="noopener noreferrer"
// //         >
// //           Learn React
// //         </a>
// //       </header>
// //     </div>
// //   );
// // }

// // export default App;

// import React from 'react';
// import RegisterForm from './components/RegisterForm';
// import StudentList from './components/StudentList';


// export default function App() {
// return (
// <div className="container">
// <h1>Student Registration</h1>
// <div className="grid">
// <RegisterForm />
// <StudentList />
// </div>
// </div>
// );
// }

// import React from 'react';
// import RegisterForm from './components/RegisterForm';
// import StudentList from './components/StudentList';

// function App() {
//   return (
//     <div>
//       <RegisterForm />
//       <StudentList />
//     </div>
//   );
// }

// export default App;

import React, { useState } from 'react';
import RegisterForm from './components/RegisterForm';
import StudentList from './components/StudentList';

function App() {
  const [refreshList, setRefreshList] = useState(false);

  return (
    <div>
      <RegisterForm onStudentAdded={() => setRefreshList(!refreshList)} />
      <StudentList key={refreshList} />
    </div>
  );
}

export default App;

