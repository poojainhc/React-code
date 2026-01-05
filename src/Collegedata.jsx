function Student(){
const students = [
  { id: 1, name: "Aarav Sharma", department: "Computer Science" },
  { id: 2, name: "Pooja Jadhav", department: "Information Technology" },
  { id: 3, name: "Rohan Patil", department: "Mechanical Engineering" },
  { id: 4, name: "Sneha Kulkarni", department: "Electronics" },
  { id: 5, name: "Aditya Verma", department: "Civil Engineering" },
  { id: 6, name: "Neha Singh", department: "Computer Science" },
  { id: 7, name: "Kunal Mehta", department: "Electrical Engineering" },
  { id: 8, name: "Anjali Deshmukh", department: "Information Technology" },
  { id: 9, name: "Vikram Rao", department: "Mechanical Engineering" },
  { id: 10, name: "Priya Nair", department: "Electronics" }
];
return(
    <div>
        <table border="2">
          <thead>
            <tr>
                <td>ID</td>
                <td>Name</td>
                <td>Department</td>
                
            </tr>
          </thead>
          <tbody>
            {
            students.map((user)=>(
                <tr>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.department}</td>
                
            </tr>
            ))
          }
          </tbody>
           
        </table>
    </div>
)
}

export default Student;

