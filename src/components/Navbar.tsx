import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navitem from "./Navitem";
function Navbar() {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const navigate = useNavigate();

    const changeNav = (index: number) => {
        setSelectedIndex(index);
        console.log("changeNav", index);
        if (index == 0) navigate("/home");
        if (index == 1) navigate("/shop");
        if (index == 2) navigate("/earn");
        if (index == 3) navigate("/offers");
        if (index == 4) navigate("/rank");
    };
    return (
        <div className="flex flex-row justify-around rounded-xl bottom-2 fixed bg-[#E9ECE9] w-[90%] left-[50%] translate-x-[-50%]">
            <Navitem
                title="Home"
                url="home"
                selected={selectedIndex == 0}
                onClick={changeNav}
                index={0}
            />
            <Navitem
                title="Shop"
                url="shop"
                selected={selectedIndex == 1}
                onClick={changeNav}
                index={1}
            />
            <Navitem
                title="Earn"
                url="earn"
                selected={selectedIndex == 2}
                onClick={changeNav}
                index={2}
            />
            <Navitem
                title="Offers"
                url="offers"
                selected={selectedIndex == 3}
                onClick={changeNav}
                index={3}
            />
            <Navitem
                title="Rank"
                url="rank"
                selected={selectedIndex == 4}
                onClick={changeNav}
                index={4}
            />
        </div>
    );
}

export default Navbar;
