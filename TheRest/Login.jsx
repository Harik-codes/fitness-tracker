import axios from "axios";

export default function Login({ setUser }) {
  const login = async (formdata) => {
    const username = formdata.get("username");
    const password = formdata.get("password");
    const user = {
      username,
      password,
    };
    try {
      const { data } = await axios.post(
        "https://fitnesstrac-kr.herokuapp.com/api/users/login",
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
      <form action={login}>
        <label>
          username:
          <input type="text" name="username" />
        </label>
        <label>
          password:
          <input type="password" name="password" />
        </label>
        <button type="submit">login</button>
      </form>
    </>
  );
}
