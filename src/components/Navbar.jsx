import {IoSearch,IoNotificationsOutline, IoHeartOutline,IoCartOutline} from "react-icons/io5"

const Navbar = () => {

    return (
        <div className="flex justify-between mx-10 py-3">
            <div className="flex gap-10">
                <h1 className="text-green-500 font-bold text-xl">Shopz</h1>
                <p>Home</p>
                <p>Man</p>
                <p>Woman</p>
                <p>Kids</p>
            </div>

            <div className="flex space-x-10">
                <IoSearch className="size-5"/>
                <IoNotificationsOutline className="size-5"/>
                <IoHeartOutline className="size-5"/>
                <IoCartOutline className="size-5"/>
            </div>
        </div>
    )
}

export default Navbar