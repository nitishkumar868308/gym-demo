
import { LoaderCircle } from "lucide-react";

export default function Loading({
    label = "Loading...",
}: {
    label?: string;
}) {
    return (
        <div className="flex min-h-40 flex-col items-center justify-center gap-3 theme-text-secondary">
            <LoaderCircle
                size={30}
                className="animate-spin text-[#8dbb1d]"
            />
            <p className="text-sm">{label}</p>
        </div>
    );
}
