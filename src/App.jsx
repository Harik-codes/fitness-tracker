import { useState } from "react";
import Activities from "../TheRest/Activities";
import Login from "../TheRest/Login";
import Register from "../TheRest/Register";
import axios from "axios";
import { useEffect } from "react";

export default function App() {
  const [user, setUser] = useState({});
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const { data } = await axios.get(
        "https://fitnesstrac-kr.herokuapp.com/api/activities",
      );
      setActivities(data);
    };
    fetchData();
  }, []);

  return (
    <>
      <h1>Activities</h1>
      <Login setUser={setUser} />
      <Register setUser={setUser} />
      <Activities
        activities={activities}
        setActivities={setActivities}
        user={user}
      />
    </>
  );
}
