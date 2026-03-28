import EmployeeCard from"./composants/EmployeeCard";




function EmployeeList({ employees }){

return(
    <div>
        {employees.map((employee)=>(<EmployeeCard key={employee.id} employee={employee}/>))}
    </div>
);
}
export default EmployeeList;