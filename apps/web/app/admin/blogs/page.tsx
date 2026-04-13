import AdminBlogManager from "@/components/AdminBlogManager";

export const metadata = {
  title: "Blog Admin Dashboard",
  description: "Manage your blog posts, create, edit, and delete content",
};

export default function AdminBlogsPage() {
  return (
    <>
      <style>{`
        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateY(1rem);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
      <AdminBlogManager />
    </>
  );
}
