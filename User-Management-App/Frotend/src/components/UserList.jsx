import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

function UsersList() {
  let [users, setUsers] = useState([]);
  let navigate = useNavigate();

  useEffect(() => {
    async function getUsers() {
      try {
        let res = await fetch("http://localhost:5000/user-api/users", {
          method: "GET",
        });

        if (res.status === 200) {
          let resObj = await res.json();
          setUsers(resObj.payload);
        } else {
          console.error("Failed to fetch users");
        }
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    }

    getUsers();
  }, []);

  // go to user
  const gotoUser = (userObj) => {
    navigate("/user", { state: { user: userObj } });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      
      <h1 className="text-4xl font-bold text-center text-gray-700 mb-10">
        List of Users
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        
        {users?.map((userObj) => (
          <div
            key={userObj.email}
            onClick={() => gotoUser(userObj)}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-2xl hover:scale-105 transition duration-300 cursor-pointer border wrap-break-word"
          >
            <p className="text-xl font-semibold text-gray-800 mb-2">
              {userObj.name}
            </p>

            <p className="text-gray-500">
              {userObj.email}
            </p>
          </div>
        ))}

      </div>
    </div>
  );
}

export default UsersList;