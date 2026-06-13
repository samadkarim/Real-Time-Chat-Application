import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BiPowerOff } from "react-icons/bi";
import { RxPencil2 } from "react-icons/rx";
import { MdExpandMore } from "react-icons/md";
import { toast } from "react-toastify";
import axios from "axios";

import { ChatState } from "../context/ChatProvider";
import { deleteUserRoute } from "../utils/APIRoutes";
import { toastOptions } from "../utils/constants";
import UpdateProfile from "./UpdateProfile";
import SubmitModal from "./Auxiliary/SubmitModal";


function UserInfo({ fetchAgain, setFetchAgain }) {
    const { user } = ChatState();
    const navigate = useNavigate();
    const [modalUpdateActive, setModalUpdateActive] = useState("not");
    const [menuOpen, setMenuOpen] = useState(false);
    //submit hooks
    const [deleteActive, setDeleteActive] = useState("not");
    const [warnText, setWarnText] = useState("");
    const [submText, setSubmText] = useState("");

    const handleLogout = async () => {
        localStorage.clear();
        navigate("/auth");
    };

    const deleteAccount = async () => {
        setModalUpdateActive("not");
        setDeleteActive("yes");
        setMenuOpen(false);
        setWarnText("You cannot restore your account. All your chats and messages will be permanently deleted.");
        setSubmText("Are you sure you want to leave your contacts and delete an account in ChatApp?")
    };

    const handleDelete = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}`, } };
            const { data } = await axios.put(`${deleteUserRoute}`, { userId: user._id, }, config);
            setFetchAgain(!fetchAgain);
            toast.success("Your account is succefuly deleted", toastOptions);
            if (data.status === true) {
                localStorage.clear();
                navigate("/login");
            }
        } catch (error) {
            toast.error(error.response.data.message, toastOptions);
        }
    };

    const handleMenuToggle = () => {
        setMenuOpen(!menuOpen);
    };

    const handleUpdateProfile = () => {
        setModalUpdateActive("active");
        setMenuOpen(false);
    };

    return (
        <div className="user-info">
            <div className="user-data">
                <img src={process.env.REACT_APP_PROFILE_PICS_PATHS + (user.profilePic || "default.svg")}
                    alt={user.username}
                    className="profile-pic" />
                <div className="user-name">
                    <h4>{user.username}</h4>
                </div>
            </div>
            <div className="user-info buttons">
                <div className="dropdown-container">
                    <button className="menu-toggle icon-button" onClick={handleMenuToggle}>
                        <MdExpandMore />
                    </button>
                    {menuOpen && (
                        <div className="dropdown-menu">
                            <button className="dropdown-item" onClick={handleUpdateProfile}>
                                <RxPencil2 /> Update Profile
                            </button>
                            <button className="dropdown-item logout" onClick={handleLogout}>
                                <BiPowerOff /> Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
            {modalUpdateActive === "active" &&
                <UpdateProfile fetchAgain={fetchAgain} setFetchAgain={setFetchAgain}
                    setModalActive={setModalUpdateActive} handleDelete={deleteAccount} />
            }
            {deleteActive === "yes" &&
                <SubmitModal setModalActive={setDeleteActive} warnText={warnText}
                    submText={submText} handleFunction={handleDelete} />
            }
        </div>
    );
}

export default UserInfo;