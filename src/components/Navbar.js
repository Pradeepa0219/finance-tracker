import { signOut } from "firebase/auth";
import { auth } from "../firebase";

function Navbar({ activeTab, setActiveTab }) {
  async function handleLogout() {
    await signOut(auth);
  }

  return (
    <nav className="navbar">
      <h2 className="logo">FinanceFlow</h2>

      <div className="menu">
        <button
          className={activeTab === "dashboard" ? "active" : ""}
          onClick={() => setActiveTab("dashboard")}
        >
          Dashboard
        </button>

        <button
          className={activeTab === "history" ? "active" : ""}
          onClick={() => setActiveTab("history")}
        >
          History
        </button>

        <button
          className={activeTab === "profile" ? "active" : ""}
          onClick={() => setActiveTab("profile")}
        >
          Profile
        </button>

        {/* LOGOUT BUTTON */}
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;


