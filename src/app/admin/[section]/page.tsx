
import { Suspense } from "react";
import AdminPages from "@/components/admin/pages/AdminPages";

export default function AdminSectionPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[60vh] items-center justify-center">
                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
                </div>
            }
        >
            <AdminPages />
        </Suspense>
    );
}
