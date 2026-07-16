import axios from "axios";

export default function Activities({ user, activities, setActivities }) {
  const deleteActivity = async (id) => {
    try {
      await axios.delete(
        `https://fitnesstrac-kr.herokuapp.com/api/activities/${id}`,
        {
          headers: {
            Authorization: `Bearer ${window.localStorage.getItem("token")}`,
          },
        },
      );
      setActivities(
        activities.filter((activity) => {
          return activity.id !== id;
        }),
      );
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      {activities.map((activity) => {
        return (
          <ul key={activity.id}>
            <li>{activity.name}</li>
            {user.id ? (
              <>
                <button
                  onClick={() => {
                    deleteActivity(activity.id);
                  }}
                >
                  delete
                </button>
              </>
            ) : null}
          </ul>
        );
      })}
    </>
  );
}
