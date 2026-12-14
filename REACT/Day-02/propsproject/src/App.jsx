
import Navbar from "./component/Navbar";

const App =()=> {
  return (
    <div className="flex gap-4 p-5">

      <Navbar title="Student Details"
        name="Name : Bala"
        course="Course: Full Stack Development">
      </Navbar>

      <Navbar title="Class Timing"
        content="Time :12 PM to 2 PM">
      </Navbar>

    </div>
  );
}

export default App;
