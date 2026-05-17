// import React, { useState } from 'react';

// const RegisterForm = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     course: '',
//   });

//   const [message, setMessage] = useState('');

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage('');

//     try {
//       const res = await fetch('/api/students', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(formData),
//       });

//       if (!res.ok) {
//         throw new Error('Failed to submit');
//       }

//       // No ESLint warning: we don’t assign the response to a variable
//       await res.json();

//       setMessage('Student registered successfully!');
//       setFormData({ name: '', email: '', course: '' });
//     } catch (error) {
//       console.error(error);
//       setMessage('Failed to register student');
//     }
//   };

//   return (
//     <div style={{ maxWidth: '400px', margin: '50px auto' }}>
//       <h2>Student Registration</h2>
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Name:</label>
//           <input
//             type="text"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div>
//           <label>Email:</label>
//           <input
//             type="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div>
//           <label>Course:</label>
//           <input
//             type="text"
//             name="course"
//             value={formData.course}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <button type="submit">Register</button>
//       </form>

//       {message && <p>{message}</p>}
//     </div>
//   );
// };

// export default RegisterForm;

import React, { useState } from 'react';
import '../styles.css';

const RegisterForm = ({ onStudentAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    enrollmentNo: '',
    course: '',
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError(false);

    try {
      const res = await fetch('http://localhost:5000/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || 'Failed to register student');
      }

      await res.json();
      setMessage('Student registered successfully!');
      setFormData({ name: '', email: '', enrollmentNo: '', course: '' });

      if (onStudentAdded) onStudentAdded();
    } catch (err) {
      console.error(err);
      setMessage(err.message);
      setError(true);
    }
  };

  return (
    <div className="container">
      <h2>Student Registration</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input name="enrollmentNo" placeholder="Enrollment No" value={formData.enrollmentNo} onChange={handleChange} required />
        <input name="course" placeholder="Course" value={formData.course} onChange={handleChange} required />
        <button type="submit">Register</button>
      </form>
      {message && <p className={error ? 'error' : 'message'}>{message}</p>}
    </div>
  );
};

export default RegisterForm;

