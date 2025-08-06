import { BsCart4 } from "react-icons/bs";
import Link from "next/link";

export default function Header() {
    return (<div className="bg-[#2d5d34] sticky top-0">
        <section className="flex justify-center p-2 max-w-6xl mx-auto text-white">
            
            <nav className="inline-flex gap-5 items-center text-xl font-bold *:cursor-pointer">
                <Link href="/">Home</Link>
                <Link href="/services">Services</Link>
                <Link href="/products">Products</Link>
                <Link href="/contact">Contact</Link>
                
                <div className="drawer drawer-end">
                    <input id="cart" type="checkbox" className="drawer-toggle" />
                    <div className="drawer-content">
                        {/* Page content here */}
                        <label htmlFor="card" className="drawer-button"><BsCart4 /></label>
                    </div>
                    <div className="drawer-side">
                        <label htmlFor="cart" aria-label="close sidebar" className="drawer-overlay"></label>
                        <ul className="menu bg-white text-base-content min-h-full w-80 p-4">
                            {/* cart product here */}
                        </ul>
                    </div>
                </div>
            </nav>
        </section>
    </div>);
}