import {Bell01, Moon01, Settings01, User01} from "@untitledui/icons";

function Header() {
    return (
        <header className="h-20 bg-white border-b border-gray-200 p-4 fixed top-0 left-64 right-0 z-10">
            <div className="h-full flex items-center justify-between px-6">
                <div className="py-4">
                    <h2 className="text-2xl font-bold text-black">Dashboard</h2>
                    <p className="text-md text-gray-500">Welcome Back, Admin</p>
                </div>

                <div className="flex items-center gap-6">
                    <button className="p-2 hover:bg-gray-50 rounded-full cursor-pointer">
                        <span className="text-gray-400"><Moon01 /></span>
                    </button>
                    <button className="p-2 hover:bg-gray-50 rounded-full cursor-pointer">
                        <span className="text-gray-400"><Settings01 /></span>
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-full relative cursor-pointer">
                        <span className="text-gray-400"><Bell01 /></span>
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-black">Admin@ihuza.com</span>
                        <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                            <User01 className="size-4" />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;