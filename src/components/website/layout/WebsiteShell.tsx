
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function WebsiteShell({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="gym-website">
            <Navbar />
            <main>{children}</main>
            <Footer />
        </div>
    );
}
