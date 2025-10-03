
import "./App.css";
import { toast } from "react-toastify";

function App() {
  const handleAddUser = (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value;
    const email = form.email.value;
    const user = { name, email };
    console.log(user);

    fetch("http://localhost:5000/users",{
      method:"POST",
      headers:{
        'content-type':"application/json",
      },
      body:JSON.stringify(user)
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        if(data.insertedId){
          toast("user added successfully");
          form.reset();
        }
      });
  };
  return (
    <div className="container">
      <h1>Simple CRUD</h1>
      <div className="forms">
        <form onSubmit={handleAddUser}>
          <input type="text" name="name" placeholder="Name" />
          <br />
          <input type="email" name="email" placeholder="Email" />
          <br />
          <input type="submit" value="Add User" />
        </form>
      </div>
    </div>
  );
}

export default App;
