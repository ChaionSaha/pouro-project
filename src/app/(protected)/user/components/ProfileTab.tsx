import { useSession } from "next-auth/react";

const ProfileTab = () => {
    const { data: session } = useSession();
    if (!session?.user) return null;
    return (
        <div className="max-w-xl mx-auto bg-white p-8 rounded-lg shadow-sm border">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                আমার প্রোফাইল
            </h2>
            <div className="space-y-4">
                <div className="flex justify-between border-b pb-2">
                    <span className="text-gray-500">নাম</span>
                    <span className="font-medium">{session?.user?.name}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                    <span className="text-gray-500">ইমেইল</span>
                    <span className="font-medium">{session?.user?.email}</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                    <span className="text-gray-500">মোবাইল</span>
                    <span className="font-medium">user phone number</span>
                </div>
                <div className="flex justify-between border-b pb-2">
                    <span className="text-gray-500">ঠিকানা</span>
                    <span className="font-medium">user address</span>
                </div>
                <div className="flex justify-between pt-2">
                    <span className="text-gray-500">ধরণ</span>
                    <span className="font-medium text-emerald-600">নাগরিক</span>
                </div>
            </div>
        </div>
    );
};

export default ProfileTab;
