let data = [
    { id: 1, name: 'John', age: 18, grade: 'A' },
    { id: 2, name: 'Sarah', age: 17, grade: 'B' },
    { id: 3, name: 'Mike', age: 19, grade: 'A-' }
  ]


  function run(){
let counter = 3

  data.push({
    id:counter + 1,
    name:"tibor",
    age:10,
    grade:'b'

  })

  const studentList = data.map(student=>{
    console.log(student)
  })
}

function addStudent(Name,Age,Grade){
    const nextId =  Math.max(...data.map(student => student.id)) + 1;
    data.push({
        id:nextId,
        name:Name,
        age:Age,
        grade:Grade

    })

    const studentList = data.forEach(student=>{
        console.log(student)
    

    })

}
addStudent("Mark",10,"B");
addStudent("Mark",10,"B");
addStudent("Mark",10,"B");

