import { auth } from "../utils/Firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { removeUser } from "../utils/userSlice";
import { LOGO } from "../utils/constants";

const Header = () => {
  const navigate = useNavigate();
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const handleSignOut = async () => {
    try {
      await signOut(auth);

      dispatch(removeUser());
      navigate("/");

      console.log("User signed out successfully");
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  console.log("Header user:", user);

  return (
    <div className="absolute w-screen top-0 left-0 p-3 z-20 flex justify-between items-center">
      {/* Netflix Logo */}
      <img
        className="w-28 md:w-40"
        src="https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAVvRDRqBcLS7fk0Qpns6gQSS3VdMMYtpN_ba4Nzu63yuVrE7JHt-MdKCNAQnJ8SrsPBqivurwF6ugwnAa54jBGNohFD6CNLHDjwQUnPO_cKrHSqgmLOAw0zUe2dRClJd4cchXguY1Bjj.svg"
        alt="Netflix Logo"
      />

      {/* User Section */}
      {user && (
        <div className="flex items-center gap-3">
          <img alt="User Icon" src={LOGO} className="w-8 md:w-10 rounded" />

          <button
            onClick={handleSignOut}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition duration-200"
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
};

export default Header;
