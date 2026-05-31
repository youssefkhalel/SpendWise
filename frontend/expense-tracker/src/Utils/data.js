import {
    LuLayoutDashboard,
    LuHandCoins,
    LuWalletMinimal,
    LuLogOut,
} from "react-icons/lu";

export const SIDE_MENU_DATA = [
    {
        id:"01",
        label:"Dashboard",
        icon:LuLayoutDashboard,
        path: "/dashboard",
    },
    {
        idd:"02",
        label:"Income",
        icon:LuWalletMinimal,
        path: "/income",
    },
    {
        idd:"03",
        label:"Expense",
        icon:LuHandCoins,
        path: "/expense",
    },
    {
        idd:"06",
        label:"Logout",
        icon:LuLogOut,
        path: "logout",
    },
];