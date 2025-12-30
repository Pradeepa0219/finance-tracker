import { useState } from "react";
import { auth } from "../firebase";
import { updateProfile } from "firebase/auth";

function EditProfileModal({ close }) {
  const [name, setName] = useState("");

  async function saveProfile() {
    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }

    await updateProfile(auth.currentUser, {
      displayName: name,
    });

    close();
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>Complete Your Profile</h2>
        <p>Please enter your name to continue</p>

        <input
          type="text"
          placeholder="Your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button onClick={saveProfile}>Save & Continue</button>
      </div>
    </div>
  );
}

export default EditProfileModal;
