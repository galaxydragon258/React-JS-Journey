import React, { useState } from 'react';





function StudentRoster() {
  // Start with some students
  const [students, setStudents] = useState([
    { id: 1, name: 'John', age: 18, grade: 'A' },
    { id: 2, name: 'Sarah', age: 17, grade: 'B' },
    { id: 3, name: 'Mike', age: 19, grade: 'A-' }
  ]);
  
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [grade, setGrade] = useState('');
  


  const handleAddStudent = () => {
  
    const nextID = students.length > 0 ? Math.max(...students.map(student => student.id)) + 1:1

    console.log(students)
    const new_Student = {
      id:nextID,
      name:name,
      age:Number(age),
      grade:grade

    }

    setStudents([...students, new_Student]);
  };
  
  const handleRemoveStudent = (id) => {
    console.log(students)
    const updatedStudnet = students.filter(student => student.id !== id);

    setStudents(updatedStudnet);
     
    
  };
  
  return (
    <div>
      <h1>👨‍🎓 Student Roster</h1>
      
      <h2>Students:</h2>
      <ul>
        {/* Use map() here */}
        {students.map((student) => (
          <li key={student.id}>
            {student.name} - Age: {student.age} - Grade: {student.grade}
            <button onClick={() => handleRemoveStudent(student.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      
      <h2>Add New Student:</h2>
      <div>
        <input 
          type="text" 
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input 
          type="number" 
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <input 
          type="text" 
          placeholder="Grade"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
        />
        <button onClick={handleAddStudent}>Add Student</button>
      </div>
    </div>
  );
}

function App() {
  return (
    <div>
      <StudentRoster />
    </div>
  );
}

export default App;