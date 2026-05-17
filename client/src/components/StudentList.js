// import React, { useEffect, useState } from 'react';
// import { fetchStudents } from '../api';


// export default function StudentList() {
// const [students, setStudents] = useState([]);
// const [loading, setLoading] = useState(true);
// const [err, setErr] = useState(null);


// async function load() {
// setLoading(true);
// try {
// const data = await fetchStudents();
// setStudents(data);
// } catch (e) {
// setErr(e.message);
// } finally {
// setLoading(false);
// }
// }


// useEffect(() => {
// load();
// const handler = () => load();
// window.addEventListener('student:added', handler);
// return () => window.removeEventListener('student:added', handler);
// }, []);


// return (
// <div className="card">
// <h2>Registered Students</h2>
// {loading && <div>Loading...</div>}
// {err && <div className="error">{err}</div>}
// {!loading && students.length === 0 && <div>No students yet.</div>}
// <ul>
// {students.map(s => (
// <li key={s._id}>
// <strong>{s.name}</strong> — {s.course} — <small>{s.enrollmentNo}</small>
// <div className="email">{s.email}</div>
// </li>
// ))}
// </ul>
// </div>
// );
// }

import React, { useEffect, useState } from 'react';
import '../styles.css';

const StudentList = () => {
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/students');
      const data = await res.json();
      setStudents(data);
    } catch (err) {
      console.error('Failed to fetch students', err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="container">
      <h2>Registered Students</h2>
      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Enrollment No</th>
              <th>Course</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s._id}>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.enrollmentNo}</td>
                <td>{s.course}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default StudentList;
