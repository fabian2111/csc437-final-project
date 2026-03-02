
import Header from "./Header";

import { Outlet } from "react-router";

export default function WebsiteLayout(){

    return <div>
        <Header></Header>
        <main className="flex flex-col gap-5 p-4">
        <Outlet />
        </main>
    </div>


}
