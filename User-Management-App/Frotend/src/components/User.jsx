import { useLocation } from "react-router";

function User() {
  let { state } = useLocation();

  const user = state?.user;
  if (!user) {
    return <div className="text-center text-red-500 text-3xl">User not found</div>;
  }

  return (
    <div className="text-center">
      <h1 className="text-5xl text-gray-600 mb-10">User Details</h1>
      <div className="max-w-md mx-auto bg-gray-100 p-6 rounded-lg shadow-lg">
        <p className="text-2xl mb-4"><strong>Name:</strong> {user.name}</p>
        <p className="text-2xl mb-4"><strong>Email:</strong> {user.email}</p>
        <p className="text-2xl mb-4"><strong>Date of Birth:</strong> {new Date(user.dateOfBirth).toLocaleDateString()}</p>
        <p className="text-2xl mb-4"><strong>Mobile Number:</strong> {user.mobileNumber}</p>
      </div>
    </div>
  );
}

export default User;