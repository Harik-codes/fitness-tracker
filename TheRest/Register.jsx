import axios from "axios";

export default function Register({ setUser }) {
  const register = async (formdata) => {
    const username = formdata.get("username");
    const password = formdata.get("password");
    const user = {
      username,
      password,
    };
    try {
      const { data } = await axios.post(
        "https://fitnesstrac-kr.herokuapp.com/api/users/register",
        user,
      );
      window.localStorage.setItem("token", data.token);
      setUser(data.user);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <form action={register}>
        <label>
          username:
          <input type="text" name="username" />
        </label>
        <label>
          password:
          <input type="password" name="password" />
        </label>
        <button type="submit">register</button>
      </form>
    </>
  );
}
