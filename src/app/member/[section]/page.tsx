
import { Suspense } from "react";
import MemberPages from "@/components/member/MemberPages";

export default function MemberSectionPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[60vh] items-center justify-center">
                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
                </div>
            }
        >
            <MemberPages />
        </Suspense>
    );
}
