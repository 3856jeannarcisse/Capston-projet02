import { useState } from "react";

function EmployeeForm({ addEmployee}){
    const [formData, setFormData]= useState({
        name: "",
        position: "",
        department: "",
    });
    const handleChange =(e) => {
        setFormData({ ...formData,
            [e.target.name]: e.target.value,
        });

    };
    const handleSubmit = (e) => {e.preventDefault();

        const newEmployee = {id: Date.now(),
            name: formData.name,
            position: formData.position,
            department: formData.department,
            status: "actif",
        };
        
        addEmployee(newEmployee);

        setFormData({
            name: "",
            position: "",
            department: "",

        });
    };
return(
<form onSubmit={handleSubmit}>
        <input
        type="text"
        name="name"
        placeholder="Nom"
        value={formData.name}
        onChange={handleChange}
        required/>

    <input
    type="text"
    name="position"
    placeholder="Position"
    value={formData.position}
    onChange={handleChange}
    required/>


    <input
    type="text"
    name="department"
    placeholder="Department"
    value={formData.department}
    onChange={handleChange}
    required/>

    <button type="Submit">Add+ an Employee</button>

</form >
            );
        
    }
    export default EmployeeForm;